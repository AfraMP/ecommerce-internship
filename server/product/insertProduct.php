<?php
	require '../connect.php';
	
	$postdata = file_get_contents("php://input");
	if(isset($_GET['Product_ID'])) {
		$image = [];
		$image_name = [];
		$image_type = [];
		$Product_ID = $_GET['Product_ID'];
		foreach($_FILES['myFile']['name'] as $key=>$val) {
		$image[$key] = mysqli_real_escape_string($con, file_get_contents($_FILES['myFile']['tmp_name'][$key]));
		$image_name[$key] = mysqli_real_escape_string($con, trim($_FILES['myFile']['name'][$key]));
		$image_type[$key] = mysqli_real_escape_string($con, trim($_FILES['myFile']['type'][$key]));
		if(substr($image_type[$key], 0, 5) != "image") {
			echo "Only images allowed";
			break;
		}
		}
		$query = "INSERT INTO `product`(`image1`, `image2`, `image3`, `image4`, `Product_ID`) VALUES ('$image[0]', '$image[1]', '$image[2]', '$image[3]', '$Product_ID')";
			if(mysqli_query($con, $query))
				echo "Image Uploaded Successfully";
			else 
				echo "Error while uploading the image";
	}
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$Category=mysqli_real_escape_string($con, trim($info->Category));
		$sql = "SELECT * FROM `category` WHERE `Category` = '$Category'";
		$result = mysqli_query($con, $sql);
		$row = mysqli_fetch_assoc($result);
		$Category_ID = $row['Category_ID'];
		$Brand = mysqli_real_escape_string($con, trim($info->Brand));
		$Product_ID = mysqli_real_escape_string($con, trim($info->Product_ID));
		$Product_name = mysqli_real_escape_string($con, trim($info->Product_name));
		$price = mysqli_real_escape_string($con, trim($info->price));
		$Quantity = mysqli_real_escape_string($con, trim($info->Quantity));
		$Description = mysqli_real_escape_string($con, trim($info->Description));
		$discount = mysqli_real_escape_string($con, trim($info->discount));
		$query="UPDATE `product` SET `Category_ID`='$Category_ID', `Product_name`='$Product_name',`Brand`='$Brand',`price`='$price', `Quantity`='$Quantity', `Description`='$Description', `discount`='$discount', `product_added_date`=NOW() WHERE `Product_ID`='$Product_ID'";

	if(mysqli_query($con, $query))
		http_response_code(201);
	else 
		http_response_code(404);
	}
?>