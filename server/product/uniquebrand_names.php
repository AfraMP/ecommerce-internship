<?php
	require '../connect.php';
		$brand = [];
		if(isset($_GET['Category_ID']) && $Category_ID = $_GET['Category_ID']) 
			$sql = "SELECT DISTINCT `Brand` FROM `product` WHERE `Category_ID` = '{$Category_ID}' ";
		else
			$sql = "SELECT DISTINCT `Brand` FROM `product`";
	if($result = mysqli_query($con, $sql))
	{
		$c = 0;
		while($row = mysqli_fetch_assoc($result))
		{
			$brand[$c] = $row['Brand'];
			$c++;
		}
	
		echo json_encode($brand);
	}
	else {
		
		http_response_code(200);
	}
		
?>