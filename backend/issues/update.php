<?php
header("Content-Type: application/json");
include("../config.php");

parse_str(file_get_contents("php://input"), $data);

$id = $_GET['id'];

$valid_status = ["open", "in_progress", "closed"];
if(isset($data['status']) && !in_array($data['status'], $valid_status)){
    http_response_code(400);
    echo json_encode(["error" => "Invalid status"]);
    exit;
}

$stmt = $conn->prepare("UPDATE issues SET title=:title, description=:description, status=:status WHERE id=:id");
$stmt->execute([
    ":title" => $data['title'],
    ":description" => $data['description'],
    ":status" => $data['status'],
    ":id" => $id
]);

echo json_encode(["message" => "Issue updated"]);
?>
