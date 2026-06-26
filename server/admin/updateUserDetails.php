<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	if(isset($_GET['admin_id']) && $admin_id=$_GET['admin_id']) {
		$info = json_decode($postdata);
		$username = mysqli_real_escape_string($con, trim($info->username));
		$firstName = mysqli_real_escape_string($con, trim($info->firstName));
		$lastName = mysqli_real_escape_string($con, trim($info->lastName));
		$email = mysqli_real_escape_string($con, trim($info->email));
		$sql = "UPDATE `admin` SET `username`='$username', `firstName`='$firstName', `lastName`='$lastName', `email`='$email' WHERE `admin_id` = '$admin_id' LIMIT 1";
		if(mysqli_query($con, $sql))
			http_response_code(201);
		else
			return http_response_code(404);
	}
?>