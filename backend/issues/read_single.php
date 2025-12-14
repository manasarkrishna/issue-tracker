<?php
header("Content-Type: application/json");
include("../config.php");

$id = $_GET['id'];

$stmt = $conn->prepare("SELECT * FROM issues WHERE id = :id");
$stmt->execute([":id" => $id]);

$result = $stmt->fetch(PDO::FETCH_ASSOC);

if($result){
    echo json_encode($result);
} else {
    http_response_code(404);
    echo json_encode(["error" => "Issue not found"]);
}
?>
