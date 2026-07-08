<?php
/**
 * Shiprocket Order Tracking
 * GET ?shipment_id=<shiprocket_shipment_id>
 * Returns current tracking status for a shipment.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

define('SR_API_KEY2',   'vanshverma973@gmail.com');
define('SR_SECRET2',    'PWnROtRw@vHu068^$EMbcaF$P$VzeDOW');
define('SR_BASE2',      'https://apiv2.shiprocket.in/v1/external');

function sr_post2(string $url, array $data, ?string $token = null): array {
    $headers = ['Content-Type: application/json', 'Accept: application/json'];
    if ($token) $headers[] = 'Authorization: Bearer ' . $token;
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($data),
        CURLOPT_HTTPHEADER     => $headers,
        CURLOPT_TIMEOUT        => 30,
    ]);
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ['code' => $code, 'body' => $body ? json_decode($body, true) : []];
}

function sr_get2(string $url, string $token): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER     => [
            'Content-Type: application/json',
            'Accept: application/json',
            'Authorization: Bearer ' . $token,
        ],
        CURLOPT_TIMEOUT => 30,
    ]);
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ['code' => $code, 'body' => $body ? json_decode($body, true) : []];
}

function sr_get_token2(): ?string {
    $r = sr_post2(SR_BASE2 . '/auth/login', ['email' => SR_API_KEY2, 'password' => SR_SECRET2]);
    if ($r['code'] === 200 && !empty($r['body']['token'])) return $r['body']['token'];
    $r = sr_post2(SR_BASE2 . '/auth/login', ['api_key' => SR_API_KEY2, 'secret_key' => SR_SECRET2]);
    if ($r['code'] === 200 && !empty($r['body']['token'])) return $r['body']['token'];
    return null;
}

$shipmentId = trim($_GET['shipment_id'] ?? '');
if (!$shipmentId) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'shipment_id query param is required']);
    exit;
}

$token = sr_get_token2();
if (!$token) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Shiprocket authentication failed']);
    exit;
}

$resp = sr_get2(SR_BASE2 . '/courier/track/shipment/' . urlencode($shipmentId), $token);

if ($resp['code'] !== 200) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Tracking request failed', 'detail' => $resp['body']]);
    exit;
}

$trackingData  = $resp['body']['tracking_data'] ?? $resp['body'];
$shipmentTrack = $trackingData['shipment_track'][0] ?? [];

echo json_encode([
    'success'       => true,
    'awbCode'       => $shipmentTrack['awb_code']       ?? '',
    'courierName'   => $shipmentTrack['courier_name']   ?? '',
    'currentStatus' => $shipmentTrack['current_status'] ?? '',
    'origin'        => $shipmentTrack['origin']         ?? '',
    'destination'   => $shipmentTrack['destination']    ?? '',
    'edd'           => $shipmentTrack['edd']            ?? '',
    'activities'    => $trackingData['shipment_track_activities'] ?? [],
]);
