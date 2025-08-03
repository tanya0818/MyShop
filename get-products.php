<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include 'db.php';

$category = $_GET['category'] ?? '';
$subcategory = $_GET['subcategory'] ?? '';
$search = $_GET['search'] ?? '';
$brand = $_GET['brand'] ?? '';
$min_price = $_GET['min_price'] ?? '';
$max_price = $_GET['max_price'] ?? '';
$rating = $_GET['rating'] ?? '';
$sort = $_GET['sort'] ?? '';

$query = "SELECT * FROM products WHERE category = ?";
$params = [$category];
$types = "s";

if (!empty($subcategory)) {
  $query .= " AND subcategory = ?";
  $params[] = $subcategory;
  $types .= "s";
}

if (!empty($brand)) {
  $query .= " AND brand = ?";
  $params[] = $brand;
  $types .= "s";
}

if (!empty($rating)) {
  $query .= " AND rating >= ?";
  $params[] = $rating;
  $types .= "i";
}

if (!empty($search)) {
  $query .= " AND name LIKE ?";
  $params[] = "%$search%";
  $types .= "s";
}

if (!empty($min_price)) {
  $query .= " AND price >= ?";
  $params[] = $min_price;
  $types .= "d";
}

if (!empty($max_price)) {
  $query .= " AND price <= ?";
  $params[] = $max_price;
  $types .= "d";
}

if ($sort === 'low-high') {
  $query .= " ORDER BY price ASC";
} elseif ($sort === 'high-low') {
  $query .= " ORDER BY price DESC";
} elseif ($sort === 'rating') {
  $query .= " ORDER BY rating DESC";
}

$stmt = $conn->prepare($query);
$stmt->bind_param($types, ...$params);
$stmt->execute();
$result = $stmt->get_result();

$products = [];
while ($row = $result->fetch_assoc()) {
  $products[] = $row;
}

echo json_encode($products);
?>
