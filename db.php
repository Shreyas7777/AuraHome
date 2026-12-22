<?php
$host = "localhost";
$user = "root";
$pass = ""; // Default XAMPP MySQL password is empty
$dbname = "aurahome_db";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Database connection failed: " . $conn->connect_error]);
    exit;
}

$conn->set_charset("utf8mb4");
?>