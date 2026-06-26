<?php
include '../connect.php';
$postdata = file_get_contents("php://input");

	$postdata = file_get_contents("php://input");
	if(empty($postdata)) {
		$upload = '';
		$path = "./../../inter/project/src/";
		$folderPath = "assets/upload_image/";
		$file_tmp = $_FILES['myFile']['tmp_name'];
		$file_ex = (explode('.',$_FILES['myFile']['name']));
		$file_ext = strtolower(end($file_ex));
		$sql = "delete from admin where email = ''";
		if(mysqli_query($con, $sql))
			http_response_code(201);
		if($file_ext == 'png' || $file_ext == 'jpg' || $file_ext == 'jpeg') {
			$file = $path . $folderPath . uniqid() . '.'.$file_ext;
			$location = $folderPath . uniqid() . '.' . $file_ext;
			move_uploaded_file($file_tmp, $file); 
			$query = "INSERT INTO `admin` (`upload_image`) VALUES ('$location')";
				if(mysqli_query($con, $query))
					echo "Location done";
		
		}
	else 
		echo "Not an image";
	}
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$username = mysqli_real_escape_string($con, trim($info->username));
		$firstName = mysqli_real_escape_string($con, trim($info->firstName));
		$lastName = mysqli_real_escape_string($con, trim($info->lastName));
		$email = mysqli_real_escape_string($con, trim($info->email));
		$password = mysqli_real_escape_string($con, trim($info->password));
		$hash = password_hash($password, PASSWORD_DEFAULT); 
		$query="UPDATE `admin` SET `username`='$username', `firstName`='$firstName', `lastName`='$lastName', `email`='$email', `password`='$hash', `last_Logged_In`=NOW() WHERE `admin_id`=(SELECT MAX(admin_id) FROM `admin`) LIMIT 1";
		if(mysqli_query($con, $query))
			http_response_code(201);
		else
			http_response_code(422);
	}
?>