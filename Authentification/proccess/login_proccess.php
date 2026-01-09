<?php
session_start();

// Include database configuration
require_once '../models/db_config.php';

// Get form data
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

// Validation
if (empty($email) || empty($password)) {
    $_SESSION['error'] = 'Email and password are required';
    header('Location: ../views/login.php');
    exit;
}

try {
    // Find user by email
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        // Login successful - store user data in session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_email'] = $user['email'];
        $_SESSION['user_name'] = $user['first_name'] . ' ' . $user['last_name'];
        $_SESSION['logged_in'] = true;

        $_SESSION['success'] = 'Login successful! Welcome back ' . $user['first_name'];
        header("Location: ../../index.php?login=success");
        $_SESSION['user_avatar'] = $user['avatar'] ?? 'default-avatar.png';
        exit;
    } else {
        $_SESSION['error'] = 'Invalid email or password';
        header('Location: ../views/login.php');
        exit;
    }

} catch(PDOException $e) {
    error_log("Login error: " . $e->getMessage());
    $_SESSION['error'] = 'Login failed. Please try again.';
    header('Location: ../views/login.php');
    exit;
}
?>