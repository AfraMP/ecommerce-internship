<?php
	require '../connect.php';
	if(isset($_GET['email']) && $email = $_GET['email']) 
	$sql = "SELECT * FROM `admin` WHERE `email` = '{$email}' LIMIT 1";
	else if(isset($_GET['admin_id']) && $admin_id = $_GET['admin_id']) 
		$sql = "SELECT * FROM `admin` WHERE `admin_id` = '{$admin_id}' LIMIT 1";
	else {
		if(isset($_GET['username']) && $username = $_GET['username'])
		$sql = "SELECT * FROM `admin` WHERE `username` = '{$username}' LIMIT 1";
	}
	if($result = mysqli_query($con, $sql)) {
		$row = mysqli_fetch_assoc($result);
		echo $json = json_encode($row);
		}
	
	else {
		echo json_encode(
				array(
					"message" => "Error")
					);
					http_response_code(200);
	}
?>