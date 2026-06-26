<?php
	require '../connect.php';
	$json= [];
	if(isset($_GET['email']) && $email = $_GET['email']) {
	$sql = "SELECT * FROM `customer` WHERE `email` = '{$email}' LIMIT 1";
	$result = mysqli_query($con, $sql);
	$row = mysqli_fetch_assoc($result);
	echo $json = json_encode($row);
	}
	else if(isset($_GET['username']) && $username = $_GET['username']) {
		$sql = "SELECT * FROM `customer` WHERE `username` = '{$username}' LIMIT 1";
		$result = mysqli_query($con, $sql);
		$row = mysqli_fetch_assoc($result);
		echo $json = json_encode($row);
	}
	else {
		echo json_encode(
				array(
					"message" => "Invalid username")
					);
					http_response_code(200);
	}
?>