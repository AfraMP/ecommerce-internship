<?php
	require 'connect.php';
	$folderPath = "upload/";
	
    	echo $_FILES['file']['type'];
   
    $file_tmp = $_FILES['file']['tmp_name'];
    $file_ext = strtolower(end(explode('.',$_FILES['file']['name'])));
    $file = $folderPath . uniqid() . '.'.$file_ext;
	$location = $_SERVER["DOCUMENT_ROOT"].$target_dir."/". $folderPath . uniqid() . '.'.$file_ext;;

	move_uploaded_file($file_tmp, $file);

	
	$postdata = file_get_contents("php://input");
	
	if(isset($postdata) && !empty($postdata)){
		$info=json_decode($postdata);
		$username = mysqli_real_escape_string($con, trim($info->username));
		$firstName = mysqli_real_escape_string($con, trim($info->firstName));
		$lastName = mysqli_real_escape_string($con, trim($info->lastName));
		$email = mysqli_real_escape_string($con, trim($info->email));
		$password = mysqli_real_escape_string($con, trim($info->password));
		$query="INSERT INTO `user`(`username`, `firstName`, `lastName`, `email`, `password`, `upload`) VALUES ('{$username}','{$firstName}','{$lastName}','{$email}','{$password}', '{$location}')";

	if(mysqli_query($con, $query)){
		http_response_code(201);

	}
	else
		http_response_code(422);
	}
		
?>

