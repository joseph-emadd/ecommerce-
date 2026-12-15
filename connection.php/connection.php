<?php
// Database connection and user registration.
// Uses a prepared statement (no SQL injection) and stores a hashed password, never the plain text.

$con = mysqli_connect('localhost', 'root', '', 'ecommerce');
if (!$con) {
    http_response_code(500);
    die('Database connection failed');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
        http_response_code(400);
        die('Please enter a valid email and password');
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = mysqli_prepare($con, 'INSERT INTO `users` (`email`, `password`) VALUES (?, ?)');
    mysqli_stmt_bind_param($stmt, 'ss', $email, $hash);

    if (mysqli_stmt_execute($stmt)) {
        echo 'Account created';
    } else {
        http_response_code(500);
        echo 'Could not create the account';
    }
    mysqli_stmt_close($stmt);
    exit;
}
