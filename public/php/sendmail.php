<?php
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$message = $_POST['message'] ?? '';
$checkbox = $_POST['checkbox'] ?? '';

if (!$name || !$phone) {
    echo "ERROR";
    exit;
}

$to = "logistics@oceanova.ru";
$subject = "Новая заявка с сайта";

// UTF-8
$subject = "=?UTF-8?B?" . base64_encode($subject) . "?=";

$body = "Имя: $name\r\n";
$body .= "Email: $email\r\n";
$body .= "Телефон: $phone\r\n";
$body .= "Сообщение: $message\r\n";
$body .= "Согласие: $checkbox\r\n";

// ВАЖНО: доменная почта!
$headers = "From: logistics@oceanova.ru\r\n"; 
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo "OK";
} else {
    echo "ERROR";
}
?>