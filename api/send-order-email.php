<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

$type = $input['type'] ?? '';
$orderData = $input['orderData'] ?? null;

if (empty($type) || empty($orderData)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required data']);
    exit();
}

$supportInfo = "
<div style='margin-top: 30px; padding: 20px; background-color: #f8f9fa; border-radius: 8px; border-left: 4px solid #2d2d2d;'>
    <h3 style='margin: 0 0 15px 0; color: #2d2d2d; font-size: 16px;'>Need Help?</h3>
    <p style='margin: 5px 0; color: #666; font-size: 14px;'>
        📧 Email: <a href='mailto:contact@aluune.com' style='color: #2d2d2d; text-decoration: none;'>contact@aluune.com</a> | 
        <a href='mailto:support@aluune.com' style='color: #2d2d2d; text-decoration: none;'>support@aluune.com</a>
    </p>
    <p style='margin: 5px 0; color: #666; font-size: 14px;'>
        📱 Phone/WhatsApp: <a href='tel:+919518623489' style='color: #2d2d2d; text-decoration: none;'>+91 95186 23489</a>
    </p>
</div>
";

function generateItemsHTML($items) {
    $html = '';
    foreach ($items as $item) {
        $html .= "
        <tr>
            <td style='padding: 15px; border-bottom: 1px solid #eee;'>
                <div style='display: flex; align-items: center; gap: 15px;'>
                    " . (isset($item['productImage']) ? "<img src='{$item['productImage']}' alt='{$item['productName']}' style='width: 60px; height: 60px; border-radius: 8px; object-fit: cover;' />" : "") . "
                    <div>
                        <strong style='color: #2d2d2d;'>{$item['productName']}</strong>
                        <p style='margin: 5px 0 0 0; color: #666; font-size: 14px;'>Qty: {$item['quantity']}</p>
                    </div>
                </div>
            </td>
            <td style='padding: 15px; border-bottom: 1px solid #eee; text-align: right;'>
                <strong>₹" . number_format($item['price'], 2) . "</strong>
            </td>
        </tr>
        ";
    }
    return $html;
}

if ($type === 'order_placed') {
    // Send email to customer
    $customerSubject = '🎉 Order Confirmed - ' . $orderData['orderId'];
    $customerMessage = "
    <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
        <div style='text-align: center; margin-bottom: 30px;'>
            <h1 style='color: #2d2d2d; margin: 0;'>Order Confirmed!</h1>
        </div>
        
        <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
            <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                Dear {$orderData['customerName']},
            </p>
            
            <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                Thank you for your order! We're excited to get your products to you. 🎁
            </p>
            
            <div style='background-color: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4CAF50;'>
                <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>Order Details</h3>
                <p style='margin: 5px 0; color: #555;'><strong>Order ID:</strong> {$orderData['orderId']}</p>
                <p style='margin: 5px 0; color: #555;'><strong>Order Date:</strong> " . date('F j, Y, g:i a') . "</p>
                <p style='margin: 5px 0; color: #555;'><strong>Status:</strong> <span style='color: #4CAF50; font-weight: bold;'>Processing</span></p>
            </div>
            
            <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Order Items</h3>
            <table style='width: 100%; border-collapse: collapse; background-color: #fff; border-radius: 8px; overflow: hidden;'>
                " . generateItemsHTML($orderData['items']) . "
                <tr>
                    <td style='padding: 15px; text-align: right;' colspan='2'>
                        <p style='margin: 5px 0; color: #666;'>Subtotal: <strong>₹" . number_format($orderData['subtotal'], 2) . "</strong></p>
                        " . (isset($orderData['discount']) && $orderData['discount'] > 0 ? "<p style='margin: 5px 0; color: #4CAF50;'>Discount: <strong>-₹" . number_format($orderData['discount'], 2) . "</strong></p>" : "") . "
                        <p style='margin: 5px 0; color: #666;'>Shipping: <strong>₹" . number_format($orderData['shipping'], 2) . "</strong></p>
                        <p style='margin: 10px 0 0 0; font-size: 18px; color: #2d2d2d;'><strong>Total: ₹" . number_format($orderData['total'], 2) . "</strong></p>
                    </td>
                </tr>
            </table>
            
            <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Shipping Address</h3>
            <div style='background-color: #f8f9fa; padding: 15px; border-radius: 5px;'>
                <p style='margin: 5px 0; color: #555;'><strong>{$orderData['shippingAddress']['fullName']}</strong></p>
                <p style='margin: 5px 0; color: #666;'>{$orderData['shippingAddress']['phone']}</p>
                <p style='margin: 5px 0; color: #666;'>
                    {$orderData['shippingAddress']['address']}, {$orderData['shippingAddress']['city']}, 
                    {$orderData['shippingAddress']['state']} {$orderData['shippingAddress']['pincode']}
                </p>
            </div>
            
            <div style='text-align: center; margin: 30px 0;'>
                <a href='https://aluune.com/account' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                    Track Your Order
                </a>
            </div>
            
            {$supportInfo}
        </div>
        
        <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
            <p>© 2026 Aluune - The Heritage of Beauty</p>
        </div>
    </div>
    ";
    
    // Send email to admin
    $adminSubject = '🛒 New Order Received - ' . $orderData['orderId'];
    $adminMessage = "
    <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
        <div style='text-align: center; margin-bottom: 30px;'>
            <h1 style='color: #2d2d2d; margin: 0;'>New Order Alert!</h1>
        </div>
        
        <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
            <div style='background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;'>
                <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>New Order Received!</h3>
                <p style='margin: 5px 0; color: #555;'><strong>Order ID:</strong> {$orderData['orderId']}</p>
                <p style='margin: 5px 0; color: #555;'><strong>Customer:</strong> {$orderData['customerName']}</p>
                <p style='margin: 5px 0; color: #555;'><strong>Email:</strong> {$orderData['customerEmail']}</p>
                <p style='margin: 5px 0; color: #555;'><strong>Total:</strong> ₹" . number_format($orderData['total'], 2) . "</p>
                <p style='margin: 5px 0; color: #555;'><strong>Order Time:</strong> " . date('F j, Y, g:i a') . "</p>
            </div>
            
            <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Order Items</h3>
            <table style='width: 100%; border-collapse: collapse; background-color: #fff; border-radius: 8px; overflow: hidden;'>
                " . generateItemsHTML($orderData['items']) . "
            </table>
            
            <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Shipping Details</h3>
            <div style='background-color: #f8f9fa; padding: 15px; border-radius: 5px;'>
                <p style='margin: 5px 0; color: #555;'><strong>{$orderData['shippingAddress']['fullName']}</strong></p>
                <p style='margin: 5px 0; color: #666;'>{$orderData['shippingAddress']['phone']}</p>
                <p style='margin: 5px 0; color: #666;'>
                    {$orderData['shippingAddress']['address']}, {$orderData['shippingAddress']['city']}, 
                    {$orderData['shippingAddress']['state']} {$orderData['shippingAddress']['pincode']}
                </p>
            </div>
            
            <div style='text-align: center; margin: 30px 0;'>
                <a href='https://aluune.com/admin/orders' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                    View in Admin Panel
                </a>
            </div>
        </div>
    </div>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Aluune <noreply@aluune.com>" . "\r\n";
    $headers .= "Reply-To: contact@aluune.com" . "\r\n";
    
    // Send to customer
    $customerEmailSent = mail($orderData['customerEmail'], $customerSubject, $customerMessage, $headers);
    
    // Send to admin
    $adminEmails = ['info@aluune.com', 'contact@aluune.com'];
    $adminEmailSent = true;
    foreach ($adminEmails as $adminEmail) {
        $sent = mail($adminEmail, $adminSubject, $adminMessage, $headers);
        if (!$sent) $adminEmailSent = false;
    }
    
    if ($customerEmailSent && $adminEmailSent) {
        echo json_encode(['success' => true, 'message' => 'Order emails sent successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to send some emails']);
    }
    
} elseif ($type === 'status_update') {
    $statusColors = [
        'processing' => '#ffc107',
        'shipped' => '#2196F3',
        'delivered' => '#4CAF50',
        'cancelled' => '#f44336'
    ];
    
    $statusColor = $statusColors[$orderData['status']] ?? '#666';
    $statusText = ucfirst($orderData['status']);
    
    $subject = '📦 Order Status Updated - ' . $orderData['orderId'];
    $message = "
    <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
        <div style='text-align: center; margin-bottom: 30px;'>
            <h1 style='color: #2d2d2d; margin: 0;'>Order Status Updated</h1>
        </div>
        
        <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
            <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                Dear {$orderData['customerName']},
            </p>
            
            <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                Your order status has been updated! 📦
            </p>
            
            <div style='background-color: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid {$statusColor};'>
                <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>Order Details</h3>
                <p style='margin: 5px 0; color: #555;'><strong>Order ID:</strong> {$orderData['orderId']}</p>
                <p style='margin: 5px 0; color: #555;'><strong>New Status:</strong> <span style='color: {$statusColor}; font-weight: bold; font-size: 18px;'>{$statusText}</span></p>
            </div>
            
            " . ($orderData['status'] === 'delivered' ? "
            <div style='background-color: #d4edda; padding: 15px; border-radius: 5px; margin: 20px 0; border: 1px solid #c3e6cb;'>
                <p style='margin: 0; color: #155724; font-weight: bold;'>🎉 Your order has been delivered! We hope you love your products!</p>
            </div>
            " : "") . "
            
            <div style='text-align: center; margin: 30px 0;'>
                <a href='https://aluune.com/account' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                    View Order Details
                </a>
            </div>
            
            {$supportInfo}
        </div>
        
        <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
            <p>© 2026 Aluune - The Heritage of Beauty</p>
        </div>
    </div>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Aluune Team <contact@aluune.com>" . "\r\n";
    $headers .= "Reply-To: contact@aluune.com" . "\r\n";
    $headers .= "Return-Path: contact@aluune.com" . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    $headers .= "X-Priority: 3" . "\r\n";
    $headers .= "X-MSMail-Priority: Normal" . "\r\n";
    $headers .= "Importance: Normal" . "\r\n";
    $headers .= "Message-ID: <" . time() . "-" . md5($orderData['orderId'] . time()) . "@aluune.com>" . "\r\n";
    
    $mailSent = mail($orderData['customerEmail'], $subject, $message, $headers);
    
    if ($mailSent) {
        echo json_encode(['success' => true, 'message' => 'Status update email sent successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to send email']);
    }
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email type']);
}
?>
