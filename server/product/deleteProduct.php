<?php
	require '../connect.php';
	if(isset($_GET['Product_ID'])) {
		$Product_ID = $_GET['Product_ID'];
		$query = "DELETE FROM `product` WHERE `Product_ID`='$Product_ID'";
		if(mysqli_query($con, $query)) {
			http_response_code(201);
		}
	}
?>