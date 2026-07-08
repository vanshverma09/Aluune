<?php
// Enable error reporting for debugging
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Your Razorpay API credentials
define('RAZORPAY_KEY_ID', 'rzp_live_SVre9l5hwAIZwz');
define('RAZORPAY_KEY_SECRET', 'YYixdrGLLjWvZVlCmjRc9GLj');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

try {
    // Get request body
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON input']);
        exit();
    }

    // Validate required fields
    $required = ['orderId', 'amount', 'customerName', 'customerEmail', 'customerPhone'];
    foreach ($required as $field) {
        if (empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit();
        }
    }

    // Amount should be in paise (multiply by 100)
    $amount = (int)($input['amount'] * 100);
    
    // Create Razorpay order
    $url = 'https://api.razorpay.com/v1/orders';
    
    $orderData = array(
        'amount' => $amount,
        'currency' => 'INR',
        'receipt' => $input['orderId'],
        'notes' => array(
            'customerId' => $input['orderId'],
            'customerEmail' => $input['customerEmail'],
            'customerName' => $input['customerName']
        )
    );

    // Initialize cURL
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($orderData));
    curl_setopt($ch, CURLOPT_USERPWD, RAZORPAY_KEY_ID . ':' . RAZORPAY_KEY_SECRET);
    curl_setopt($ch, CURLOPT_HTTPAUTH, CURLAUTH_BASIC);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);  // For development
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);      // For development
    curl_setopt($ch, CURLOPT_VERBOSE, false);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);

    if ($error) {
        http_response_code(500);
        echo json_encode(['error' => 'cURL error: ' . $error]);
        exit();
    }

    // Parse response
    $orderResponse = json_decode($response, true);
    
    // Check if JSON decode failed
    if ($orderResponse === null) {
        http_response_code(500);
        echo json_encode(['error' => 'Invalid response from Razorpay', 'details' => $response]);
        exit();
    }

    // Check HTTP status code
    if ($httpCode !== 200 && $httpCode !== 201) {
        http_response_code($httpCode);
        echo json_encode(['error' => $orderResponse['description'] ?? 'Failed to create order', 'httpCode' => $httpCode]);
        exit();
    }

    // Check if order ID exists in response
    if (!isset($orderResponse['id'])) {
        http_response_code(500);
        echo json_encode(['error' => 'No order ID in Razorpay response', 'response' => $orderResponse]);
        exit();
    }

    // Return successful response
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'razorpayOrderId' => $orderResponse['id'],
        'amount' => $input['amount'],
        'keyId' => RAZORPAY_KEY_ID,
        'customerName' => $input['customerName'],
        'customerEmail' => $input['customerEmail'],
        'customerPhone' => $input['customerPhone']
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Exception: ' . $e->getMessage()]);
}
?>
