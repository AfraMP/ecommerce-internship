<?php
require '../connect.php';
$postdata = file_get_contents("php://input");

	$postdata = file_get_contents("php://input");
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$username = mysqli_real_escape_string($con, trim($info->username));
		$firstName = mysqli_real_escape_string($con, trim($info->firstName));
		$lastName = mysqli_real_escape_string($con, trim($info->lastName));
		$email = mysqli_real_escape_string($con, trim($info->email));
		$password = mysqli_real_escape_string($con, trim($info->password));
		$hash = password_hash($password, PASSWORD_DEFAULT); 
		$query="INSERT INTO `customer`(`username`, `firstName`, `lastName`, `email`, `password`, `date`) VALUES ('$username', '$firstName', '$lastName', '$email', '$hash', NOW())";
		if(mysqli_query($con, $query))
			http_response_code(201);
		else
			http_response_code(422);
	}
?>