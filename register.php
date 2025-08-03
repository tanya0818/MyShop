<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header('Content-Type: application/json');

include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$mobile = $data['mobile'] ?? '';
$password = $data['password'] ?? '';

if (!$name || !$email || !$password) {
  echo json_encode(["success" => false, "message" => "All fields are required."]);
  exit;
}

// Check if email already exists
$check = $conn->prepare("SELECT id FROM users WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
  echo json_encode(["success" => false, "message" => "Email already registered."]);
} else {
  $hashed_password = password_hash($password, PASSWORD_DEFAULT);
  $stmt = $conn->prepare("INSERT INTO users (name, email, mobile, password, created_at) VALUES (?, ?, ?, ?, NOW())");
  $stmt->bind_param("ssss", $name, $email, $mobile, $hashed_password);
  
  if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Registration successful."]);
  } else {
    echo json_encode(["success" => false, "message" => "Registration failed."]);
  }
}
