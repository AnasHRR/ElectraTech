<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');

// Create a debug log function
function debug_log($message) {
    file_put_contents('email_debug.log', date('Y-m-d H:i:s') . " - " . $message . "\n", FILE_APPEND);
}

// Check if it's a POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get and validate email
    $email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
    
    if (!$email) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
        exit;
    }
    
    debug_log("Attempting to send email to: " . $email);
    
    try {
        $mail = new PHPMailer(true);
        
        // Server settings with detailed debugging
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'electratech.contact@gmail.com';
        $mail->Password = 'bdej zvoh bilw hkcl';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;
        $mail->Timeout = 30;
        
        // Enable verbose debugging
        $mail->SMTPDebug = SMTP::DEBUG_SERVER; // This will show detailed SMTP conversation
        $mail->Debugoutput = function($str, $level) {
            debug_log("SMTP Level $level: $str");
        };
        
        // Additional SMTP options for better compatibility
        $mail->SMTPOptions = array(
            'ssl' => array(
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            )
        );
        
        // Recipients
        $mail->setFrom('electratech.contact@gmail.com', 'ElectraTech');
        $mail->addAddress($email);
        $mail->addReplyTo('electratech.contact@gmail.com', 'ElectraTech Contact');
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = 'Welcome to ElectraTech - Premium Electronics Store';
        $mail->Body = getEmailTemplate();
        $mail->AltBody = getPlainTextTemplate();
        
        // Set character set
        $mail->CharSet = 'UTF-8';
        
        debug_log("Sending email...");
        
        if ($mail->send()) {
            debug_log("Email sent successfully to: " . $email);
            echo json_encode(['success' => true, 'message' => 'Successfully subscribed! Welcome email sent.']);
        } else {
            debug_log("Mailer send() returned false");
            throw new Exception('Mailer failed to send without throwing exception');
        }
        
    } catch (Exception $e) {
        $error_msg = "Email error: " . $e->getMessage();
        debug_log($error_msg);
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to send welcome email. Please try again later. Error: ' . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
}

function getEmailTemplate() {
    return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='UTF-8'>
            <style>
                body { 
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                    background: linear-gradient(135deg, #121212 0%, #1e1e1e 50%, #2a2a2a 100%);
                    color: #ffffffff; 
                    margin: 0;
                    padding: 40px;
                }
                .container { 
                    max-width: 600px; 
                    margin: 0 auto; 
                    background: #ffffffff; 
                    border-radius: 16px; 
                    padding: 40px; 
                    border: 1px solid #000000;
                }
                .header { 
                    text-align: center; 
                    margin-bottom: 30px; 
                }
                .logo { 
                    font-size: 2.5rem; 
                    font-weight: 700; 
                    color: #ff3c00; 
                    margin-bottom: 20px;
                }
                .welcome-text { 
                    font-size: 1.8rem; 
                    margin-bottom: 20px; 
                    color: #ffd700;
                }
                .message { 
                    font-size: 1.1rem; 
                    line-height: 1.6; 
                    margin-bottom: 30px;
                    color: #000000ff;
                }
                .features { 
                    background: rgba(255,60,0,0.1); 
                    padding: 20px; 
                    border-radius: 8px; 
                    margin: 25px 0; 
                    border-left: 4px solid #ff3c00;
                }
                .feature-item { 
                    margin: 10px 0; 
                    display: flex; 
                    align-items: center;
                }
                .feature-item i { 
                    color: #ff3c00; 
                    margin-right: 10px; 
                }
                .cta-button { 
                    display: inline-block; 
                    background: linear-gradient(135deg, #ff3c00 0%, #e03500 100%); 
                    color: white; 
                    padding: 12px 30px; 
                    text-decoration: none; 
                    border-radius: 8px; 
                    font-weight: 600; 
                    margin: 20px 0; 
                    text-align: center;
                }
                .footer { 
                    text-align: center; 
                    margin-top: 30px; 
                    padding-top: 20px; 
                    border-top: 1px solid #000000; 
                    color: #000000; 
                    font-size: 0.9rem;
                }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <div class='logo'>Electra<span style='color:#000000'>Tech</span></div>
                    <h1 class='welcome-text'>Welcome to ElectraTech!</h1>
                </div>
                
                <p class='message'>
                    Thank you for subscribing to our newsletter! We're excited to have you as part of our 
                    tech community. Get ready to receive exclusive deals, product launches, and tech insights 
                    delivered straight to your inbox.
                </p>
                
                <div class='features'>
                    <h3 style='color:#ff3c00; margin-top:0;'>What to expect:</h3>
                    <div class='feature-item'>
                        <i>✓</i> <span>Exclusive discounts and promotions</span>
                    </div>
                    <div class='feature-item'>
                        <i>✓</i> <span>Early access to new product launches</span>
                    </div>
                    <div class='feature-item'>
                        <i>✓</i> <span>Tech tips and industry insights</span>
                    </div>
                    <div class='feature-item'>
                        <i>✓</i> <span>Limited-time offers and flash sales</span>
                    </div>
                </div>
                
                <div style='text-align:center;'>
                    <a href='https://yourwebsite.com' class='cta-button'>Explore Our Products</a>
                </div>
                
                <p class='message'>
                    Stay tuned for our next newsletter. In the meantime, feel free to explore our 
                    latest collection of premium electronics and cutting-edge technology.
                </p>
                
                <div class='footer'>
                    <p>ElectraTech - Premium Electronics Store</p>
                    <p>Fès, Morocco | +212 706-200331</p>
                    <p>
                        <a href='https://yourwebsite.com/unsubscribe' style='color:#ff3c00; text-decoration:none;'>
                            Unsubscribe
                        </a> 
                        | 
                        <a href='https://yourwebsite.com/contact' style='color:#ff3c00; text-decoration:none;'>
                            Contact Support
                        </a>
                    </p>
                </div>
            </div>
        </body>
        </html>
    ";
}

function getPlainTextTemplate() {
    return "Welcome to ElectraTech!

Thank you for subscribing to our newsletter! We're excited to have you as part of our tech community. Get ready to receive exclusive deals, product launches, and tech insights.

What to expect:
- Exclusive discounts and promotions
- Early access to new product launches
- Tech tips and industry insights
- Limited-time offers and flash sales

Visit: https://yourwebsite.com

ElectraTech - Premium Electronics Store
123 Tech Street, Silicon Valley
+212 706-200331

Unsubscribe: https://yourwebsite.com/unsubscribe
Contact: https://yourwebsite.com/contact";
}

function saveSubscriber($email) {
    // Your database saving logic here
}
?>