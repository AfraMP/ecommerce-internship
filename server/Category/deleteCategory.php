<?php
	require '../connect.php';
	if(isset($_GET['Category_ID'])) {
		$Category_ID = $_GET['Category_ID'];
		$query = "DELETE FROM `category` WHERE `Category_ID`='$Category_ID'";
		if(mysqli_query($con, $query)) {
			http_response_code(201);
		}
	}
?>