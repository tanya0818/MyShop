<?php
session_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header('Content-Type: application/json');

if (isset($_SESSION['user_id'])) {
  echo json_encode([
    "loggedIn" => true,
    "name" => $_SESSION['user_name']
  ]);
} else {
  echo json_encode([
    "loggedIn" => false
  ]);
}
