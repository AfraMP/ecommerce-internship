<?php
require '../connect.php';
$postdata = file_get_contents("php://input");

	$postdata = file_get_contents("php://input");
	if(isset($postdata) && !empty($postdata) && isset($_GET['userId'])){
		$userId = $_GET['userId'];
		$info=json_decode($postdata);
		$date = mysqli_real_escape_string($con, trim($info->date));
		$query="UPDATE `admin` SET `last_Logged_In`='$date' WHERE `admin_id` = '$userId' LIMIT 1";
		if(mysqli_query($con, $query))
			http_response_code(201);
		else
			http_response_code(422);
	}
?>