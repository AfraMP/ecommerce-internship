<?php
	require '../connect.php'; 
	$images = [];
	if(isset($_GET['Product_ID']) && $Product_ID = $_GET['Product_ID']) {
	$sql = "SELECT `image1`, `image2`, `image3`, `image4` FROM `product` WHERE `Product_ID` = '$Product_ID' LIMIT 1";
	if($result = mysqli_query($con, $sql))
	{
		while($row = mysqli_fetch_assoc($result)){
		$images = array($row['image1'], $row['image2'], $row['image3'], $row['image4']);
		if($_GET['i']) {
		$i = $_GET['i'];
		echo $images[$i - 1];
		}
		}
	}
	else
		http_response_code(404);
	}
?>
