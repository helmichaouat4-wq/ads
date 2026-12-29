<?php

session_start();
require_once __DIR__ . '/../vendor/autoload.php';


$transport = Swift_SmtpTransport::newInstance()
    //:->setUsername('marwen.garraoui@aderivatives.com')
    //->setPassword('')
;

$error=false;
$mailer = Swift_Mailer::newInstance($transport);

#$emails = parse_ini_file("emails_properties.ini");

#$emailFrom = $emails['sender'];

#$emailTo = $emails['receiver'];

if(isset($_POST['brochure'])){ //case request download brochure
    $firstName = htmlentities($_POST['firstName']);
    if(!$firstName){
        $_SESSION["firstName"] ="first name cannot be  empty";
        $error=true;
    }

    $lastName = htmlentities($_POST['lastName']);
    if(!$lastName){
        $_SESSION["lastName"] ="last name cannot be  empty";
        $error=true;
    }

    $email = htmlentities($_POST['email']);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION["email"] ="invalid email ";
        $error=true;
    }

    $brochure = htmlentities($_POST['brochure']);
    if(!$brochure){
        $_SESSION["brochure"] ="brochure cannot be  empty";
        $error=true;

    }else{
        switch ($brochure) {
            case "QuantaraCapitalMarketFr":
                $requestedBrochure = "Brochure Quantara Capital Market version francaise";
                break;
            case "QuantaraPrivateEquityEn":
                $requestedBrochure = "Brochure Quantara Private Equity version anglaise";
                break;
            case "QuantaraPrivateEquityFr":
                $requestedBrochure = "Brochure Quantara Private Equity version francaise";
                break;
            default:
                $requestedBrochure = "Invalid Brochure";
        }
    }

    $establishment = htmlentities($_POST['establishment']);
    if(!$establishment){
        $_SESSION["establishment"] ="establishment cannot be  empty";
        $error=true;
    }

    $country = htmlentities($_POST['country']);
    if(!$country){
        $_SESSION["country"] ="country cannot be  empty";
        $error=true;
    }

    $Body = "";
    $Body = "This is a Brochure Request. Sent By: ";
    $Body .= "\n";
    $Body .= "\n";
    $Body .= "Last Name: ";
    $Body .= $lastName;
    $Body .= "\n";
    $Body .= "First Name: ";
    $Body .= $firstName;
    $Body .= "\n";
    $Body .= "Estableshment: ";
    $Body .= $establishment;
    $Body .= "\n";
    $Body .= "country: ";
    $Body .= $country;
    $Body .= "\n";
    $Body .= "Email: ";
    $Body .= $email;
    $Body .= "\n";
    $Body .= "Brochure: ";
    $Body .= $requestedBrochure;
    $Body .= "\n";
    $message = Swift_Message::newInstance('Brochure Request');

}elseif(isset($_POST['offerTitle'])){ //case recruitment
    $firstName = htmlentities($_POST['firstName']);
    if(!$firstName){
        $_SESSION["firstName"] ="first name cannot be  empty";
        $error=true;
    }

    $lastName = htmlentities($_POST['lastName']);
    if(!$lastName){
        $_SESSION["lastName"] ="last name cannot be  empty";
        $error=true;
    }

    $email = htmlentities($_POST['email']);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION["email"] ="invalid email ";
        $error=true;
    }

    $phoneNumber = htmlentities($_POST['phoneNumber']);
    if(!$phoneNumber){
        $_SESSION["phoneNumber"] ="phone number cannot be  empty";
        $error=true;

    }
    $message = htmlentities($_POST['message']);
    if(!$message){
        $_SESSION["message"] ="message cannot be  empty";
        $error=true;
    }

    $offerTitle = htmlentities($_POST['offerTitle']);
    if(!$offerTitle){
        $_SESSION["offerTitle"] ="Offer Title cannot be  empty";
    }


    $Body = "";
    $Body = "This is a recruitment request. Sent By: ";
    $Body .= "\n";
    $Body .= "\n";
    $Body .= "Last Name: ";
    $Body .= $lastName;
    $Body .= "\n";
    $Body .= "First Name: ";
    $Body .= $firstName;
    $Body .= "\n";
    $Body .= "Phone Number: ";
    $Body .= $phoneNumber;
    $Body .= "\n";
    $Body .= "Offer Title: ";
    $Body .= $offerTitle;
    $Body .= "\n";
    $Body .= "Email: ";
    $Body .= $email;
    $Body .= "\n";
    $Body .= "message: ";
    $Body .= $message;
    $Body .= "\n";
    $message = Swift_Message::newInstance('Recruitment Request');

}else{ //case contact us
    $name = htmlentities($_POST['name']);
    if(!$name){
        $_SESSION["name"] ="name cannot be  empty";
        $error=true;
    }

    $email = htmlentities($_POST['email']);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $_SESSION["email"] ="invalid email ";
        $error=true;
    }

    $message = htmlentities($_POST['message']);
    if(!$message){
        $_SESSION["message"] ="message cannot be  empty";
        $error=true;
    }

    $Body = "";
    $Body = "This is a contact request. Sent By: ";
    $Body .= "\n";
    $Body .= "\n";
    $Body .= "Name: ";
    $Body .= $name;
    $Body .= "\n";
    $Body .= "Email: ";
    $Body .= $email;
    $Body .= "\n";
    $Body .= "Message: ";
    $Body .= $message;
    $Body .= "\n";

    $message = Swift_Message::newInstance('Contact Request');
}

// send email
if($error==false){
    $error_message="you should fill all informations";
    $message = Swift_Message::newInstance('Quantaragroup')
        ->setFrom($email)
        ->setTo(array('contact@aderivatives.com'))
        ->setBody($Body)
    ;
    if($mailer->send($message)){
        $_SESSION["result_message"] ="Your message was sent successfully";
        header('Location: /index.html');
    }
    else{
        $_SESSION["result_message"] ="Your message cannot be sent";
        header('Location: /index.html');
    }
}
else{
    $_SESSION["emptyData"] ="there are empty fields";
    header('Location: /index.html');
}

?>
