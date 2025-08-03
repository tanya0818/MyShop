<?php
session_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header('Content-Type: application/json');

include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (!$email || !$password) {
  echo json_encode(["success" => false, "message" => "Email and password required."]);
  exit;
}

$stmt = $conn->prepare("SELECT id, name, password FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
  $user = $result->fetch_assoc();

  if (password_verify($password, $user['password'])) {
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_name'] = $user['name'];

    echo json_encode([
      "success" => true,
      "message" => "Login successful",
      "user" => [
        "id" => $user['id'],
        "name" => $user['name']
      ]
    ]);
  } else {
    echo json_encode(["success" => false, "message" => "Invalid credentials."]);
  }
} else {
  echo json_encode(["success" => false, "message" => "User not found."]);
}
