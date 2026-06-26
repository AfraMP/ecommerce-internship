<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$user_email = mysqli_real_escape_string($con, trim($info->email));
		$userId = mysqli_real_escape_string($con, trim($info->userId));
		$Product_ID = mysqli_real_escape_string($con, trim($info->Product_ID));
		$Product_name = mysqli_real_escape_string($con, trim($info->Product_name));
		$Quantity = mysqli_real_escape_string($con, trim($info->Quantity));
		$price = mysqli_real_escape_string($con, trim($info->price));
		$query="INSERT INTO `cart` ( `user_Id`, `user_email`, `Product_ID`,`Product_name`,`Quantity`, `price`) VALUES (  '$userId', '$user_email', '$Product_ID', '$Product_name', '$Quantity', '$price')";

	if(mysqli_query($con, $query)){
		http_response_code(201);

	}
	else
		http_response_code(422);
	}
?>