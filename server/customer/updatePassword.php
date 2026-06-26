<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	if(isset($postdata) && !empty($postdata)) {
		$info = json_decode($postdata);
		$email = mysqli_real_escape_string($con, trim($info->email));
		$password = mysqli_real_escape_string($con, trim($info->password));
		$hash = password_hash($password, PASSWORD_DEFAULT); 
		$sql = "UPDATE `customer` SET `password`='$hash' WHERE `email` = '$email' LIMIT 1";
		if(mysqli_query($con, $sql))
			http_response_code(201);
		else
			return http_response_code(404);
	}
?>