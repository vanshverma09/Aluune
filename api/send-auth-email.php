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
$userEmail = $input['email'] ?? '';
$userName = $input['name'] ?? 'Valued Customer';
$profileCompletion = $input['profileCompletion'] ?? 0;

if (empty($userEmail)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email is required']);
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

$subject = '';
$htmlMessage = '';
$plainTextMessage = '';

switch ($type) {
    case 'signup':
        $subject = 'Welcome to the Aluune Family!';
        
        // Plain text version
        $plainTextMessage = "
Dear {$userName},

Welcome to the Aluune Family!

We're thrilled to have you join us on this journey of heritage beauty and premium suncare. Your account has been successfully created, and you're now part of our exclusive community!

Unlock Your WELCOME10 Coupon!
Complete your profile to unlock WELCOME10 coupon and get 10% off (up to Rs.200) on your first order!

Profile Completion: {$profileCompletion}%

Complete Your Profile: https://aluune.com/account
Start Shopping: https://aluune.com/shop

Need Help?
Email: contact@aluune.com | support@aluune.com
Phone/WhatsApp: +91 95186 23489

© 2026 Aluune - The Heritage of Beauty
Aluune Beauty Products
Delhi, India

Visit Website: https://aluune.com
";
        
        $htmlMessage = "
        <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
            <div style='text-align: center; margin-bottom: 30px;'>
                <h1 style='color: #2d2d2d; margin: 0;'>Welcome to Aluune!</h1>
            </div>
            
            <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    Dear {$userName},
                </p>
                
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    Welcome to the <strong>Aluune Family</strong>! 🎉
                </p>
                
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    We're thrilled to have you join us on this journey of heritage beauty and premium suncare. 
                    Your account has been successfully created, and you're now part of our exclusive community!
                </p>
                
                <div style='background-color: #f0f8ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4CAF50;'>
                    <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>🎁 Unlock Your WELCOME10 Coupon!</h3>
                    <p style='margin: 5px 0; color: #555; font-size: 15px;'>
                        Complete your profile to unlock <strong>WELCOME10</strong> coupon and get <strong>10% off (up to ₹200)</strong> on your first order!
                    </p>
                    <p style='margin: 10px 0 5px 0; color: #555; font-size: 14px;'>
                        Profile Completion: <strong>{$profileCompletion}%</strong>
                    </p>
                    <a href='https://aluune.com/account' style='display: inline-block; margin-top: 15px; padding: 12px 24px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold;'>
                        Complete Your Profile
                    </a>
                </div>
                
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    Start exploring our premium collection of suncare products crafted with heritage and science.
                </p>
                
                <div style='text-align: center; margin: 30px 0;'>
                    <a href='https://aluune.com/shop' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                        Start Shopping
                    </a>
                </div>
                
                {$supportInfo}
            </div>
            
            <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
                <p>© 2026 Aluune - The Heritage of Beauty</p>
                <p><strong>Aluune Beauty Products</strong><br/>Delhi, India</p>
                <p>
                    <a href='https://aluune.com' style='color: #999; text-decoration: none;'>Visit Website</a> | 
                    <a href='https://aluune.com/privacy' style='color: #999; text-decoration: none;'>Privacy Policy</a> | 
                    <a href='https://aluune.com/terms' style='color: #999; text-decoration: none;'>Terms</a>
                </p>
            </div>
        </div>
        ";
        break;
        
    case 'login':
        $subject = 'Login Alert - Aluune Account';
        
        // Plain text version
        $plainTextMessage = "
Dear {$userName},

Your Aluune account was just accessed.

Login Time: " . date('F j, Y, g:i a') . "
Email: {$userEmail}

If this wasn't you, please contact our support team immediately to secure your account.

View My Account: https://aluune.com/account

Need Help?
Email: contact@aluune.com | support@aluune.com
Phone/WhatsApp: +91 95186 23489

© 2026 Aluune - The Heritage of Beauty
Aluune Beauty Products
Delhi, India
";
        
        $htmlMessage = "
        <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
            <div style='text-align: center; margin-bottom: 30px;'>
                <h1 style='color: #2d2d2d; margin: 0;'>Login Detected</h1>
            </div>
            
            <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    Dear {$userName},
                </p>
                
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    Your Aluune account was just accessed.
                </p>
                
                <div style='background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;'>
                    <p style='margin: 5px 0; color: #555;'><strong>Login Time:</strong> " . date('F j, Y, g:i a') . "</p>
                    <p style='margin: 5px 0; color: #555;'><strong>Email:</strong> {$userEmail}</p>
                </div>
                
                <p style='font-size: 16px; color: #333; line-height: 1.6;'>
                    If this wasn't you, please contact our support team immediately to secure your account.
                </p>
                
                <div style='text-align: center; margin: 30px 0;'>
                    <a href='https://aluune.com/account' style='display: inline-block; padding: 12px 24px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold;'>
                        View My Account
                    </a>
                </div>
                
                {$supportInfo}
            </div>
            
            <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
                <p>© 2026 Aluune - The Heritage of Beauty</p>
                <p><strong>Aluune Beauty Products</strong><br/>Delhi, India</p>
            </div>
        </div>
        ";
        break;
        
    default:
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid email type']);
        exit();
}

// Email headers with anti-spam configuration
$boundary = md5(time());
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"" . "\r\n";
$headers .= "From: Aluune Team <contact@aluune.com>" . "\r\n";
$headers .= "Reply-To: contact@aluune.com" . "\r\n";
$headers .= "Return-Path: contact@aluune.com" . "\r\n";
$headers .= "List-Unsubscribe: <https://aluune.com/account>" . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "X-Priority: 3" . "\r\n";
$headers .= "X-MSMail-Priority: Normal" . "\r\n";
$headers .= "Importance: Normal" . "\r\n";
$headers .= "Message-ID: <" . time() . "-" . md5($userEmail . time()) . "@aluune.com>" . "\r\n";

// Combine plain text and HTML
$message = "--{$boundary}\r\n";
$message .= "Content-Type: text/plain; charset=UTF-8\r\n";
$message .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$message .= $plainTextMessage . "\r\n\r\n";
$message .= "--{$boundary}\r\n";
$message .= "Content-Type: text/html; charset=UTF-8\r\n";
$message .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$message .= $htmlMessage . "\r\n\r\n";
$message .= "--{$boundary}--";

// Send email
$mailSent = mail($userEmail, $subject, $message, $headers);

if ($mailSent) {
    echo json_encode([
        'success' => true,
        'message' => 'Email sent successfully'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to send email'
    ]);
}
?>
