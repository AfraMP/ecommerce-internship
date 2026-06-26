<?php
	require '../connect.php';
	$postdata =  file_get_contents("php://input");
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$Category = mysqli_real_escape_string($con, trim($info->Category));
		$sql = "SELECT *  from `category` WHERE `Category`='$Category'"; 
		$row = mysqli_fetch_assoc(mysqli_query($con, $sql));
		$Category_ID = $row['Category_ID'];
		echo $Category_ID;
		$Product_ID = mysqli_real_escape_string($con, trim($info->Product_ID));
		$Product_name = mysqli_real_escape_string($con, trim($info->Product_name));
		$price = mysqli_real_escape_string($con, trim($info->price));
		$Quantity = mysqli_real_escape_string($con, trim($info->Quantity));
		$Description = mysqli_real_escape_string($con, trim($info->Description));
		$Brand = mysqli_real_escape_string($con, trim($info->Brand));
		$query="UPDATE `product` SET `Category_ID`='$Category_ID', `Product_name`='$Product_name',`price`='$price', `Quantity`='$Quantity', `Description`='$Description', `Brand`='$Brand' WHERE  `Product_ID`='$Product_ID' LIMIT 1";

	if(mysqli_query($con, $query))
		http_response_code(201);
	else 
		http_response_code(404);
	}
?>


			