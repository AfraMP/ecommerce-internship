<?php
    require '../connect.php';
	if(isset($_GET['userId'])) {
		$userId = $_GET['userId'];
		$sql = "SELECT * FROM `orders` WHERE `user_id` = $userId";
	}
	if(isset($_GET['userId']) && isset($_GET['Product_ID'])) {
		$Product_ID = $_GET['Product_ID'];
		$sql = "SELECT * FROM `orders` WHERE `user_id` = $userId AND `Product_ID` = '$Product_ID'";
	}
	else {
		$sql = "SELECT * FROM `orders`";
	}
	$order = [];
	if($result = mysqli_query($con, $sql)) {
		$c = 0;
		if(mysqli_num_rows($result) != 0) {
			while($row = mysqli_fetch_assoc($result))
			{
				$order[$c]['Product_ID'] = $row['Product_ID'];
				$order[$c]['user_id'] = $row['user_id'];
				$order[$c]['order_id'] = $row['order_id'];
				$order[$c]['user_email'] = $row['email'];
				$order[$c]['address'] = $row['address'];
				$order[$c]['price'] = $row['amount'];
				$order[$c]['phone'] = $row['phone'];
				$order[$c]['payment'] = $row['payment'];
				$order[$c]['Quantity'] = $row['Quantity'];
				$c++;
			}
		
			echo json_encode($order);
		}
		else
			echo json_encode($order);
	}
	else
		http_response_code(404);
?>