<?php
	require '../connect.php';
	$token = null;
	$headers = apache_request_headers();
	
	$postdata = file_get_contents('php://input');
	if(isset($postdata) && (!empty($postdata))) {
		$request = json_decode($postdata);
		$username = $request->username;
		$password = $request->password;
			$sql="select * from customer where username='$username'";
			$result=mysqli_query($con,$sql);
			$row=mysqli_fetch_assoc($result);
			if(mysqli_num_rows($result)!=0 && password_verify($password, $row['password'])){
				$customer_id = $row['id'];
				$token = openssl_random_pseudo_bytes(16);
				$token = bin2hex($token);
				echo json_encode(
				array(
					"message" => "Successful Login",
					"token" => $token,
					"user" => $username,
					"id" => $customer_id)
					);
					http_response_code(200);
			}
			else{
				echo json_encode(
				array(
					"message" => "Incorrect user or password",
					"token" => "failed")
					);
					http_response_code(200);
			}
	}
		
?>