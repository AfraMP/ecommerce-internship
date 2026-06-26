<?php
	require '../connect.php';
	
	$postdata = file_get_contents("php://input");
	
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$Category_ID = mysqli_real_escape_string($con, trim($info->Category_ID));
		$Category = mysqli_real_escape_string($con, trim($info->Category));
		$query="INSERT INTO `category` (`Category`, `Category_ID`) VALUES ('$Category', '$Category_ID')";

	if(mysqli_query($con, $query)){
		http_response_code(201);

	}
	else
		http_response_code(422);
	}
?>