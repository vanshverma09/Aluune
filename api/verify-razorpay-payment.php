<?php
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
define('RAZORPAY_KEY_SECRET', 'E0NQL021vEcw4dqOa1Fq8FGh');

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

    // Validate required fields for signature verification
    $required = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature'];
    foreach ($required as $field) {
        if (empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit();
        }
    }

    // Verify payment signature
    $razorpay_order_id = $input['razorpay_order_id'];
    $razorpay_payment_id = $input['razorpay_payment_id'];
    $razorpay_signature = $input['razorpay_signature'];

    // Create signature
    $payment_data = $razorpay_order_id . "|" . $razorpay_payment_id;
    $generated_signature = hash_hmac('sha256', $payment_data, RAZORPAY_KEY_SECRET);

    if ($generated_signature === $razorpay_signature) {
        // Signature is valid - Payment is verified
        http_response_code(200);
        echo json_encode([
            'verified' => true,
            'message' => 'Payment verified successfully',
            'razorpay_payment_id' => $razorpay_payment_id,
            'razorpay_order_id' => $razorpay_order_id
        ]);
    } else {
        // Signature verification failed
        http_response_code(400);
        echo json_encode([
            'verified' => false,
            'message' => 'Payment verification failed - Invalid signature'
        ]);
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
