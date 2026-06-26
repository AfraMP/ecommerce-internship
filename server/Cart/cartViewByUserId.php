<?php
    require '../connect.php';
	if(isset($_GET['userId'])) {
		$userId = $_GET['userId'];
	$cart = [];
	$sql = "SELECT * FROM `cart` WHERE `user_id` = $userId";
	if($result = mysqli_query($con, $sql)) {
		$c = 0;
		if(mysqli_num_rows($result) != 0) {
			while($row = mysqli_fetch_assoc($result))
			{
				$cart[$c]['user_email'] = $row['user_email'];
				$cart[$c]['Product_ID'] = $row['Product_ID'];
				$cart[$c]['Product_name'] = $row['Product_name'];
				$cart[$c]['price'] = $row['price'];
				$cart[$c]['Quantity'] = $row['Quantity'];
				$c++;
			}
		
			echo json_encode($cart);
		}
		else
			echo json_encode($cart);
	}
	else
		http_response_code(404);
	}
?>