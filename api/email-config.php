<?php
/**
 * Email Configuration for Aluune
 * 
 * IMPORTANT: To ensure emails land in inbox instead of spam:
 * 
 * 1. DOMAIN SETUP (Required):
 *    - Add SPF record to your DNS:
 *      TXT: v=spf1 a mx ip4:YOUR_SERVER_IP ~all
 *    
 *    - Add DKIM record (ask your hosting provider for DKIM keys)
 *    
 *    - Add DMARC record:
 *      TXT: v=DMARC1; p=none; rua=mailto:dmarc@aluune.com
 * 
 * 2. SMTP SETUP (Highly Recommended):
 *    Instead of PHP mail(), use SMTP for better deliverability.
 *    Install PHPMailer or use services like:
 *    - SendGrid
 *    - Amazon SES
 *    - Mailgun
 *    - SMTP2GO
 * 
 * 3. EMAIL VALIDATION:
 *    - Use a real sender email that exists (contact@aluune.com)
 *    - Make sure contact@aluune.com can receive replies
 *    - Avoid "noreply@" addresses
 * 
 * 4. CONTENT BEST PRACTICES:
 *    - Balance text-to-image ratio
 *    - Avoid spam trigger words (FREE, WIN, CLICK HERE)
 *    - Include physical address in footer
 *    - Provide unsubscribe link (for marketing emails)
 * 
 * 5. TESTING:
 *    - Test with mail-tester.com
 *    - Send test emails to Gmail, Outlook, Yahoo
 *    - Check spam score
 * 
 * EXAMPLE SMTP SETUP WITH PHPMAILER:
 * 
 * require 'vendor/autoload.php';
 * use PHPMailer\PHPMailer\PHPMailer;
 * 
 * $mail = new PHPMailer(true);
 * $mail->isSMTP();
 * $mail->Host = 'smtp.your-provider.com';
 * $mail->SMTPAuth = true;
 * $mail->Username = 'your-smtp-username';
 * $mail->Password = 'your-smtp-password';
 * $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
 * $mail->Port = 587;
 * $mail->setFrom('contact@aluune.com', 'Aluune Team');
 * $mail->addAddress($recipientEmail);
 * $mail->isHTML(true);
 * $mail->Subject = $subject;
 * $mail->Body = $htmlMessage;
 * $mail->send();
 */

// Email configuration constants
define('EMAIL_FROM_ADDRESS', 'contact@aluune.com');
define('EMAIL_FROM_NAME', 'Aluune Team');
define('EMAIL_REPLY_TO', 'contact@aluune.com');

// Admin emails
define('ADMIN_EMAILS', ['info@aluune.com', 'contact@aluune.com']);

// Support contact info
define('SUPPORT_EMAIL_PRIMARY', 'contact@aluune.com');
define('SUPPORT_EMAIL_SECONDARY', 'support@aluune.com');
define('SUPPORT_PHONE_1', '+91 95186 23489');
define('SUPPORT_PHONE_2', '+91 95186 23489');
define('SUPPORT_WHATSAPP_1', '+919518623489');
define('SUPPORT_WHATSAPP_2', '+919518623489');

// Rate limiting (optional - implement if needed)
define('MAX_EMAILS_PER_HOUR', 50);
define('MAX_EMAILS_PER_IP_PER_HOUR', 5);

/**
 * Helper function to generate email headers
 */
function getEmailHeaders($from = EMAIL_FROM_ADDRESS, $replyTo = EMAIL_REPLY_TO, $additionalHeaders = []) {
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: " . EMAIL_FROM_NAME . " <{$from}>\r\n";
    $headers .= "Reply-To: {$replyTo}\r\n";
    $headers .= "Return-Path: {$from}\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    $headers .= "X-Priority: 3\r\n";
    $headers .= "X-MSMail-Priority: Normal\r\n";
    $headers .= "Importance: Normal\r\n";
    $headers .= "Message-ID: <" . time() . "-" . md5(uniqid()) . "@aluune.com>\r\n";
    
    foreach ($additionalHeaders as $key => $value) {
        $headers .= "{$key}: {$value}\r\n";
    }
    
    return $headers;
}

/**
 * Send email with proper error handling
 */
function sendEmail($to, $subject, $message, $headers = null) {
    if ($headers === null) {
        $headers = getEmailHeaders();
    }
    
    // Log email attempt (optional)
    error_log("Sending email to: {$to}, Subject: {$subject}");
    
    $result = mail($to, $subject, $message, $headers);
    
    if (!$result) {
        error_log("Failed to send email to: {$to}");
    }
    
    return $result;
}

/**
 * DNS SETUP CHECKLIST:
 * 
 * 1. SPF Record (TXT):
 *    Name: @
 *    Value: v=spf1 a mx ip4:YOUR_SERVER_IP ~all
 * 
 * 2. DKIM Record (TXT):
 *    Name: default._domainkey
 *    Value: (Get from your hosting provider or email service)
 * 
 * 3. DMARC Record (TXT):
 *    Name: _dmarc
 *    Value: v=DMARC1; p=none; rua=mailto:dmarc@aluune.com
 * 
 * 4. MX Records:
 *    Make sure your domain has proper MX records set up
 * 
 * VERIFY YOUR SETUP:
 * - https://mxtoolbox.com/spf.aspx
 * - https://mxtoolbox.com/dkim.aspx
 * - https://www.mail-tester.com/
 */
?>
