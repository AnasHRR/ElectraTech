<?php
session_start();

// Include database configuration
require_once '../models/db_config.php';

// Get form data
$firstName = $_POST['first_name'] ?? '';
$lastName = $_POST['last_name'] ?? '';
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';
$confirmPassword = $_POST['confirm_password'] ?? '';

// Validation
if (empty($firstName) || empty($lastName) || empty($email) || empty($password) || empty($confirmPassword)) {
    $_SESSION['error'] = 'All fields are required';
    header('Location: ../views/signup.php');
    exit;
}

if ($password !== $confirmPassword) {
    $_SESSION['error'] = 'Passwords do not match';
    header('Location: ..views/signup.php');
    exit;
}

if (strlen($password) < 6) {
    $_SESSION['error'] = 'Password must be at least 6 characters long';
    header('Location: ../views/signup.php');
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $_SESSION['error'] = 'Invalid email format';
    header('Location: ../views/signup.php');
    exit;
}

try {
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->rowCount() > 0) {
        $_SESSION['error'] = 'Email already registered';
        header('Location: ../views/signup.php');
        exit;
    }

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insert new user
    $stmt = $pdo->prepare("INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)");
    $stmt->execute([$firstName, $lastName, $email, $hashedPassword]);

    $_SESSION['success'] = 'Account created successfully! Please login.';
    header('Location: ../views/login.php');
    exit;

} catch(PDOException $e) {
    error_log("Signup error: " . $e->getMessage());
    $_SESSION['error'] = 'Registration failed. Please try again.';
    header('Location: ../views/signup.php');
    exit;
}
?>