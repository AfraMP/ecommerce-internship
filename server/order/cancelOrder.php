<?php
    require '../connect.php';
	if(isset($_GET['userId']) && isset($_GET['Product_ID'])) {
		$userId = $_GET['userId'];
		$Product_ID = $_GET['Product_ID'];
		$sql = "DELETE FROM `orders` WHERE `Product_ID`='$Product_ID' AND `user_id` = '$userId'";
	if($result = mysqli_query($con, $sql))
		http_response_code(200);
	else
		http_response_code(404);
	}
?>