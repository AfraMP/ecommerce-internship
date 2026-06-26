<?php
	require '../connect.php';
	if(isset($_GET['Category_ID']) && $Category_ID = $_GET['Category_ID']) {
	$sql = "SELECT * FROM `category` WHERE `Category_ID` = '{$Category_ID}' LIMIT 1";
	$result = mysqli_query($con, $sql);
	$row = mysqli_fetch_assoc($result);
	echo $json = json_encode($row);
	}
	else if(isset($_GET['Category']) && $Category = $_GET['Category']) {
	$sql = "SELECT * FROM `Category` WHERE `Category` = '{$Category}' LIMIT 1";
	$result = mysqli_query($con, $sql);
	$row = mysqli_fetch_assoc($result);
	echo $json = json_encode($row);
	}
	else {
			http_response_code(200);
	}
?>