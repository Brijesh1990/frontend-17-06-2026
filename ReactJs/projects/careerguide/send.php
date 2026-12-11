<?php
//Import PHPMailer classes into the global namespace
//These must be at the top of your script, not inside a function
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

if(isset($_POST["btn_send"]))
{ 
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/Exception.php';
require 'PHPMailer/SMTP.php';
//Create an instance; passing `true` enables exceptions
$mail = new PHPMailer(true);
try {
$name=$_POST["name"];
$email=$_POST["email"];
$mob=$_POST["mob"];
$msg=$_POST["message"];
// $random=mt_rand("11111,99999");
//Server settings
$mail->SMTPDebug = FALSE;                      //Enable verbose debug output
$mail->isSMTP();                                            //Send using SMTP
$mail->Host       = 'smtp.gmail.com';                     //Set the SMTP server to send through
$mail->SMTPAuth   = true;                                   //Enable SMTP authentication
$mail->Username   = 'brijeshpandey.tops@gmail.com';                     //SMTP username
$mail->Password   = 'enrk wprb bwqs uzgj';                               //SMTP password
$mail->SMTPSecure = "TLS";            //Enable implicit TLS encryption
$mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`

//Recipients
$mail->setFrom($_POST["email"], 'Mailer');
$mail->addAddress('brijeshpandey.tops@gmail.com', 'Admin');     //Add a recipient
//Content
$mail->isHTML(true);                                  //Set email format to HTML
$mail->Subject = 'contact us form  details of customers';
$mail->Body    = 
$mail->Body = '
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>
<body style="margin:0; padding:20px; background:#f4f6f8; font-family:Arial,sans-serif;">

<div style="max-width:600px; margin:20px auto; background:#ffffff; border-radius:8px; overflow:hidden;">

<div style="background:#2563eb; color:#ffffff; padding:20px; text-align:center;">
<h2 style="margin:0;">New Contact Form Submission</h2>
</div>

<div style="padding:25px; color:#333333;">
<p>Hello,</p>
<p>You have received a new inquiry through your website contact form.</p>

<table style="width:100%; border-collapse:collapse; margin-top:20px;">
<tr>
<td style="padding:12px; border:1px solid #eeeeee; font-weight:bold; width:30%;">Name</td>
<td style="padding:12px; border:1px solid #eeeeee;">' . htmlspecialchars($name) . '</td>
</tr>
<tr>
<td style="padding:12px; border:1px solid #eeeeee; font-weight:bold;">Email</td>
<td style="padding:12px; border:1px solid #eeeeee;">' . htmlspecialchars($email) . '</td>
</tr>
<tr>
<td style="padding:12px; border:1px solid #eeeeee; font-weight:bold;">Mobile</td>
<td style="padding:12px; border:1px solid #eeeeee;">' . htmlspecialchars($mob) . '</td>
</tr>
<tr>
<td style="padding:12px; border:1px solid #eeeeee; font-weight:bold;">Message</td>
<td style="padding:12px; border:1px solid #eeeeee;">' . nl2br(htmlspecialchars($msg)) . '</td>
</tr>
</table>

<p style="margin-top:25px;">Please review this inquiry and respond accordingly.</p>

<p>Thank you!<br>
<strong>Website Contact Form</strong></p>
</div>

<div style="background:#f4f6f8; padding:15px; text-align:center; color:#888888; font-size:12px;">
This is an automated email notification.
</div>

</div>

</body>
</html>';

$mail->send();
echo "<script>
alert('Thanks for send contact us details Our one of admin will contact with You Soon')
window.location='contact.html'
</script>";
} 
catch (Exception $e) {
echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
}