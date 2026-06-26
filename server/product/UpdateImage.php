<?php
	require '../connect.php';
	$postdata = file_get_contents("php://input");
	if (isset($postdata)) {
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
			
			$query = "UPDATE `product` SET `image1`= '$image[0]', `image2`= '$image[1]', `image3`= '$image[2]', `image4`= '$image[3]' WHERE `Product_ID` = '$Product_ID' LIMIT 1";
			if(mysqli_query($con, $query))
				echo "Image Uploaded Successfully";
			else 
				echo "Error while uploading the image";
		
	}
?>
