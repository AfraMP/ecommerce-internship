<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	if(isset($_GET['Product_ID'])) {
		$Product_ID = $_GET['Product_ID'];
		$info = json_decode($postdata);
		$Quantity = mysqli_real_escape_string($con, trim($info->Quantity));
		$Ordered_count = mysqli_real_escape_string($con, trim($info->Ordered_count));
		$sql = "UPDATE `product` SET `Quantity`='$Quantity', `Ordered_count` = '$Ordered_count' WHERE `Product_ID` = '$Product_ID' LIMIT 1";
		if(mysqli_query($con, $sql))
			http_response_code(201);
		else
			return http_response_code(404);
	}
?>