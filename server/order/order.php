<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$user_email = mysqli_real_escape_string($con, trim($info->email));
		$userId = mysqli_real_escape_string($con, trim($info->userId));
		$Product_ID = mysqli_real_escape_string($con, trim($info->Product_ID));
		$address = mysqli_real_escape_string($con, trim($info->address));
		$Quantity = mysqli_real_escape_string($con, trim($info->Quantity));
		$price = mysqli_real_escape_string($con, trim($info->price));
		$payment = mysqli_real_escape_string($con, trim($info->payment));
		$phone = mysqli_real_escape_string($con, trim($info->phone));
		$query="INSERT INTO `orders` ( `user_id`, `email`, `Product_ID`,`address`,`Quantity`, `amount`, `payment`, `phone`) VALUES ( '$userId', '$user_email', '$Product_ID', '$address', '$Quantity', '$price', '$payment', '$phone')";

	if(mysqli_query($con, $query)){
		http_response_code(201);

	}
	else
		http_response_code(422);
	}
?>