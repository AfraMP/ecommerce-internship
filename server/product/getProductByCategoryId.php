<?php
	require '../connect.php';
	$Product = [];
	if(isset($_GET['Category_ID']) && $Category_ID = $_GET['Category_ID']) {
		$sql = "SELECT * FROM `product` WHERE `Category_ID` = '$Category_ID'";
		if($result = mysqli_query($con, $sql))
		{
			$c = 0;
			while($row = mysqli_fetch_assoc($result))
			{
				$Product[$c]['Product_ID'] = $row['Product_ID'];
				$Product[$c]['Category_ID'] = $row['Category_ID'];
				$Product[$c]['Brand'] = $row['Brand'];
				$Product[$c]['Product_name'] = $row['Product_name'];
				$Product[$c]['Quantity'] = $row['Quantity'];
				$Product[$c]['Ordered_count'] = $row['Ordered_count'];
				$Product[$c]['Description'] = $row['Description'];
				$Product[$c]['price'] = $row['price'];
				$Product[$c]['discount'] = $row['discount'];
				$c++;
			}
		
			echo json_encode($Product);
		
		
			}
			else {
			$Product = 0;
			echo json_encode($Product);
			http_response_code(200);
		}
	}
?>