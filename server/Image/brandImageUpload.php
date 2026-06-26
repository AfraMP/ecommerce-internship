<?php
require '../connect.php';
$postdata = file_get_contents("php://input");

	
		$file_ex = (explode('.',$_FILES['myFile']['name']));
		$file_ext = strtolower(end($file_ex));
		if($file_ext == 'png' || $file_ext == 'jpg') {
			$image = mysqli_real_escape_string($con, file_get_contents($_FILES['myFile']['tmp_name']));
			$image_name = mysqli_real_escape_string($con, trim($_FILES['myFile']['name']));
			$image_type = mysqli_real_escape_string($con, trim($_FILES['myFile']['type']));
			
			$query = "INSERT INTO `brand`(`image`) VALUES ('$image')";
				if(mysqli_query($con, $query))
					echo "Image Uploaded Successfully";
				else 
					echo "Error while uploading the image";
		}
			else 
				echo "Only images are allowed";
		
?>