<?php
	require '../connect.php'; 
	if(isset($_GET['Product_ID']) && $Product_ID = $_GET['Product_ID']) {
	$sql = "SELECT `image1` FROM `product` WHERE `Product_ID` = '$Product_ID' LIMIT 1";
	if($result = mysqli_query($con, $sql))
	{
		
		while($row = mysqli_fetch_assoc($result)){
		echo $row['image1'];
	}
	}
	else
		http_response_code(404);
	}
?>
