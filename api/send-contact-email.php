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

$name = $input['name'] ?? '';
$email = $input['email'] ?? '';
$subject = $input['subject'] ?? '';
$message = $input['message'] ?? '';

if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit();
}

// Email to admin
$adminSubject = '📨 New Contact Form Submission - ' . $subject;
$adminMessage = "
<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
    <div style='text-align: center; margin-bottom: 30px;'>
        <h1 style='color: #2d2d2d; margin: 0;'>New Contact Message</h1>
    </div>
    
    <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
        <div style='background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;'>
            <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>Contact Details</h3>
            <p style='margin: 5px 0; color: #555;'><strong>Name:</strong> {$name}</p>
            <p style='margin: 5px 0; color: #555;'><strong>Email:</strong> {$email}</p>
            <p style='margin: 5px 0; color: #555;'><strong>Subject:</strong> {$subject}</p>
            <p style='margin: 5px 0; color: #555;'><strong>Submitted:</strong> " . date('F j, Y, g:i a') . "</p>
        </div>
        
        <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Message</h3>
        <div style='background-color: #f8f9fa; padding: 20px; border-radius: 5px; border-left: 3px solid #2d2d2d;'>
            <p style='margin: 0; color: #333; line-height: 1.6; white-space: pre-wrap;'>{$message}</p>
        </div>
        
        <div style='text-align: center; margin: 30px 0;'>
            <a href='mailto:{$email}' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                Reply to Customer
            </a>
        </div>
    </div>
    
    <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
        <p>© 2026 Aluune - The Heritage of Beauty</p>
    </div>
</div>
";

// Auto-reply to customer
$customerSubject = '✅ We Received Your Message - Aluune';
$customerMessage = "
<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;'>
    <div style='text-align: center; margin-bottom: 30px;'>
        <h1 style='color: #2d2d2d; margin: 0;'>Thank You for Contacting Us!</h1>
    </div>
    
    <div style='background-color: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);'>
        <p style='font-size: 16px; color: #333; line-height: 1.6;'>
            Dear {$name},
        </p>
        
        <p style='font-size: 16px; color: #333; line-height: 1.6;'>
            Thank you for reaching out to Aluune! We've received your message and our team will get back to you within 24-48 hours.
        </p>
        
        <div style='background-color: #d4edda; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4CAF50;'>
            <h3 style='margin: 0 0 10px 0; color: #2d2d2d;'>Your Message Details</h3>
            <p style='margin: 5px 0; color: #555;'><strong>Subject:</strong> {$subject}</p>
            <p style='margin: 5px 0; color: #555;'><strong>Submitted:</strong> " . date('F j, Y, g:i a') . "</p>
        </div>
        
        <h3 style='color: #2d2d2d; margin: 20px 0 10px 0;'>Your Message:</h3>
        <div style='background-color: #f8f9fa; padding: 15px; border-radius: 5px;'>
            <p style='margin: 0; color: #666; line-height: 1.6; white-space: pre-wrap;'>{$message}</p>
        </div>
        
        <div style='margin-top: 30px; padding: 20px; background-color: #f8f9fa; border-radius: 8px; border-left: 4px solid #2d2d2d;'>
            <h3 style='margin: 0 0 15px 0; color: #2d2d2d; font-size: 16px;'>Need Immediate Assistance?</h3>
            <p style='margin: 5px 0; color: #666; font-size: 14px;'>
                📧 Email: <a href='mailto:contact@aluune.com' style='color: #2d2d2d; text-decoration: none;'>contact@aluune.com</a> | 
                <a href='mailto:support@aluune.com' style='color: #2d2d2d; text-decoration: none;'>support@aluune.com</a>
            </p>
            <p style='margin: 5px 0; color: #666; font-size: 14px;'>
                📱 Phone/WhatsApp: <a href='tel:+919518623489' style='color: #2d2d2d; text-decoration: none;'>+91 95186 23489</a>
            </p>
        </div>
        
        <div style='text-align: center; margin: 30px 0;'>
            <a href='https://aluune.com' style='display: inline-block; padding: 14px 28px; background-color: #2d2d2d; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;'>
                Visit Our Website
            </a>
        </div>
    </div>
    
    <div style='text-align: center; margin-top: 30px; color: #999; font-size: 12px;'>
        <p>© 2026 Aluune - The Heritage of Beauty</p>
        <p>
            <a href='https://aluune.com' style='color: #999; text-decoration: none;'>Visit Website</a> | 
            <a href='https://aluune.com/privacy' style='color: #999; text-decoration: none;'>Privacy Policy</a> | 
            <a href='https://aluune.com/terms' style='color: #999; text-decoration: none;'>Terms</a>
        </p>
    </div>
</div>
";

$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: {$name} via Aluune <contact@aluune.com>" . "\r\n";
$headers .= "Reply-To: {$email}" . "\r\n";
$headers .= "Return-Path: contact@aluune.com" . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "X-Priority: 3" . "\r\n";
$headers .= "X-MSMail-Priority: Normal" . "\r\n";
$headers .= "Importance: Normal" . "\r\n";
$headers .= "Message-ID: <" . time() . "-" . md5($email . time()) . "@aluune.com>" . "\r\n";

// Send to admin emails
$adminEmails = ['info@aluune.com', 'contact@aluune.com'];
$adminEmailsSent = true;
foreach ($adminEmails as $adminEmail) {
    $sent = mail($adminEmail, $adminSubject, $adminMessage, $headers);
    if (!$sent) $adminEmailsSent = false;
}

// Send auto-reply to customer
$customerHeaders = "MIME-Version: 1.0" . "\r\n";
$customerHeaders .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$customerHeaders .= "From: Aluune Team <contact@aluune.com>" . "\r\n";
$customerHeaders .= "Reply-To: contact@aluune.com" . "\r\n";
$customerHeaders .= "Return-Path: contact@aluune.com" . "\r\n";
$customerHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$customerHeaders .= "X-Priority: 3" . "\r\n";
$customerHeaders .= "X-MSMail-Priority: Normal" . "\r\n";
$customerHeaders .= "Importance: Normal" . "\r\n";
$customerHeaders .= "Message-ID: <" . time() . "-" . md5($email . time()) . "@aluune.com>" . "\r\n";

$customerEmailSent = mail($email, $customerSubject, $customerMessage, $customerHeaders);

if ($adminEmailsSent && $customerEmailSent) {
    echo json_encode([
        'success' => true,
        'message' => 'Your message has been sent successfully! We\'ll get back to you soon.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to send message. Please try again or contact us directly.'
    ]);
}
?>
