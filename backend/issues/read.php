<?php
header("Content-Type: application/json");
include("../config.php");

$status = $_GET['status'] ?? null;

if($status){
    $stmt = $conn->prepare("SELECT * FROM issues WHERE status = :status");
    $stmt->execute([":status" => $status]);
} else {
    $stmt = $conn->prepare("SELECT * FROM issues");
    $stmt->execute();
}

echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
