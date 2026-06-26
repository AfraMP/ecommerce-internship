<?php
include '../connect.php';
	if(isset($_GET['admin_id']) && $admin_id=$_GET['admin_id']) {
		$query = "SELECT `upload_image` FROM `admin` WHERE `admin_id` = '$admin_id'";
		$path = "./../../internship_angular/project/src/";
		$folderPath = "assets/upload_image/";
		if($result = mysqli_query($con, $query))  {
			$row=mysqli_fetch_assoc($result);
			$image_path = $path . $row['upload_image'];
			if(file_exists($image_path)) {
				unlink($image_path);
			}
		}
		$file_tmp = $_FILES['myFile']['tmp_name'];
		$file_ex = (explode('.',$_FILES['myFile']['name']));
		$file_ext = strtolower(end($file_ex));
		if($file_ext == 'png' || $file_ext == 'jpg' || $file_ext == 'jpeg') {
			$location = $folderPath . uniqid() . '.' . $file_ext;
			$file = $path . $location;
			move_uploaded_file($file_tmp, $file); 
			$query = "UPDATE `admin` SET  `upload_image`='$location' WHERE `admin_id` = '$admin_id'";
				if(mysqli_query($con, $query))
					http_response_code(201);
				else
					echo "Error uploading";
		
		}
	else 
		echo "Not an image";
	}
?>