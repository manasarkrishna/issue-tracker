<?php
header("Content-Type: application/json");
include("../config.php");

$data = json_decode(file_get_contents("php://input"), true);

if(empty($data['title'])){
    http_response_code(400);
    echo json_encode(["error" => "Title is required"]);
    exit;
}

$query = $conn->prepare("INSERT INTO issues (title, description) VALUES (:title, :description)");
$query->execute([
    ":title" => $data['title'],
    ":description" => $data['description']
]);

echo json_encode(["message" => "Issue created successfully"]);
?>
