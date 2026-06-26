<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	if(isset($postdata) && !empty($postdata) && isset($_GET['Category_ID'])) {
		$Category_ID = isset($_GET['Category_ID']);
		$info = json_decode($postdata);
		$Category = mysqli_real_escape_string($con, trim($info->Category));
		$sql = "UPDATE `category` SET `Category`='$Category' WHERE `Category_ID` = '$Category_ID' ";
		if(mysqli_query($con, $sql))
			http_response_code(201);
		else
			return http_response_code(404);
	}
?>