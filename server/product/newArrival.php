<?php
require '../connect.php';  
	$Product = [];
		$sql = "SELECT * FROM product ORDER BY product_added_date DESC ";
	if($result = mysqli_query($con, $sql))
	{
		$c = 0;
		while($row = mysqli_fetch_assoc($result))
		{
			$Product[$c]['Category_ID'] = $row['Category_ID'];
			$Product[$c]['Product_ID'] = $row['Product_ID'];
			$Product[$c]['Product_name'] = $row['Product_name'];
			$Product[$c]['Quantity'] = $row['Quantity'];
			$Product[$c]['Ordered_count'] = $row['Ordered_count'];
			$Product[$c]['Purchased'] = $row['Purchased'];
			$Product[$c]['Brand'] = $row['Brand'];
			$Product[$c]['Description'] = $row['Description'];
			$Product[$c]['price'] = $row['price'];
			$Product[$c]['discount'] = $row['discount'];
			$Product[$c]['product_added_date'] = $row['product_added_date'];
			$c++;
		}
	
		echo json_encode($Product);
	} 
	else
		http_response_code(404);
?>
