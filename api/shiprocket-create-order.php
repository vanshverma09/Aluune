<?php
/**
 * Shiprocket Order Creation
 * Called from the frontend after successful payment to push the order into Shiprocket.
 * POST JSON body: { orderId, customerName, email, phone, address, city, state,
 *                   pincode, items[], paymentMethod, subtotal, discount }
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// ── Shiprocket credentials ─────────────────────────────────────────────────
define('SR_API_KEY',       'vanshverma973@gmail.com');
define('SR_SECRET_KEY',    'PWnROtRw@vHu068^$EMbcaF$P$VzeDOW');
define('SR_BASE',          'https://apiv2.shiprocket.in/v1/external');
define('SR_PICKUP',        'Primary');   // Name of your pickup location in Shiprocket dashboard
define('SR_HSN',           3304);        // HSN code for skincare / cosmetics

// ── HTTP helpers ───────────────────────────────────────────────────────────
function sr_post(string $url, array $data, ?string $token = null): array {
    $headers = ['Content-Type: application/json', 'Accept: application/json'];
    if ($token) $headers[] = 'Authorization: Bearer ' . $token;

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($data),
        CURLOPT_HTTPHEADER     => $headers,
        CURLOPT_TIMEOUT        => 30,
        CURLOPT_SSL_VERIFYPEER => true,
    ]);
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ['code' => $code, 'body' => $body ? json_decode($body, true) : []];
}

// ── Authentication ─────────────────────────────────────────────────────────
// Try standard email/password format first (API Key as email, Secret as password),
// then fall back to explicit api_key/secret_key fields.
function sr_get_token(): ?string {
    $r = sr_post(SR_BASE . '/auth/login', ['email' => SR_API_KEY, 'password' => SR_SECRET_KEY]);
    if ($r['code'] === 200 && !empty($r['body']['token'])) return $r['body']['token'];

    $r = sr_post(SR_BASE . '/auth/login', ['api_key' => SR_API_KEY, 'secret_key' => SR_SECRET_KEY]);
    if ($r['code'] === 200 && !empty($r['body']['token'])) return $r['body']['token'];

    return null;
}

$token = sr_get_token();
if (!$token) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Shiprocket authentication failed. Verify API credentials.']);
    exit;
}

// ── Parse request body ─────────────────────────────────────────────────────
$input = json_decode(file_get_contents('php://input'), true);
if (empty($input['orderId'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'orderId is required']);
    exit;
}

// Split full name into first / last
$fullName  = trim($input['customerName'] ?? 'Customer');
$nameParts = explode(' ', $fullName, 2);
$firstName = $nameParts[0];
$lastName  = $nameParts[1] ?? '';

// Normalise phone → 10 digits
$phone = preg_replace('/\D/', '', $input['phone'] ?? '');
if (strlen($phone) > 10) $phone = substr($phone, -10);

// Build line items and compute total weight (300 g per unit)
$orderItems  = [];
$totalWeight = 0.0;
foreach ((array) ($input['items'] ?? []) as $item) {
    $qty   = max(1, (int) ($item['quantity'] ?? 1));
    $price = (float) ($item['price'] ?? 0);
    $sku   = preg_replace('/[^a-z0-9\-]/', '', strtolower((string) ($item['productId'] ?? $item['productName'] ?? 'product')));

    $orderItems[] = [
        'name'          => (string) ($item['productName'] ?? 'Product'),
        'sku'           => $sku ?: 'product',
        'units'         => $qty,
        'selling_price' => number_format($price, 2, '.', ''),
        'discount'      => '0',
        'tax'           => '0',
        'hsn'           => SR_HSN,
    ];
    $totalWeight += 0.3 * $qty;
}
$totalWeight = max(0.1, round($totalWeight, 2));

// Map payment method
$pmRaw = strtolower($input['paymentMethod'] ?? 'upi');
$pm    = ($pmRaw === 'cod') ? 'COD' : 'Prepaid';

// ── Create order in Shiprocket ─────────────────────────────────────────────
$payload = [
    'order_id'              => $input['orderId'],
    'order_date'            => date('Y-m-d H:i'),
    'pickup_location'       => SR_PICKUP,
    'billing_customer_name' => $firstName,
    'billing_last_name'     => $lastName,
    'billing_address'       => (string) ($input['address'] ?? ''),
    'billing_address_2'     => '',
    'billing_isd_code'      => '91',
    'billing_phone'         => $phone,
    'billing_country'       => 'India',
    'billing_state'         => (string) ($input['state'] ?? ''),
    'billing_city'          => (string) ($input['city'] ?? ''),
    'billing_pincode'       => (string) ($input['pincode'] ?? ''),
    'billing_email'         => (string) ($input['email'] ?? ''),
    'shipping_is_billing'   => true,
    'order_items'           => $orderItems,
    'payment_method'        => $pm,
    'shipping_charges'      => 0,
    'giftwrap_charges'      => 0,
    'transaction_charges'   => 0,
    'total_discount'        => (float) ($input['discount'] ?? 0),
    'sub_total'             => (float) ($input['subtotal'] ?? 0),
    'length'                => 10,
    'breadth'               => 7,
    'height'                => 7,
    'weight'                => $totalWeight,
];

$resp = sr_post(SR_BASE . '/orders/create/adhoc', $payload, $token);

if (!in_array($resp['code'], [200, 201], true) || empty($resp['body']['order_id'])) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error'   => 'Shiprocket order creation failed',
        'detail'  => $resp['body'] ?? null,
        'code'    => $resp['code'],
    ]);
    exit;
}

$b = $resp['body'];
echo json_encode([
    'success'           => true,
    'shiprocketOrderId' => $b['order_id']     ?? null,
    'shipmentId'        => $b['shipment_id']  ?? null,
    'awbCode'           => $b['awb_code']     ?? '',
    'courierName'       => $b['courier_name'] ?? '',
    'status'            => $b['status']       ?? '',
]);
