<?php
    require '../connect.php';
	$reg = [];
	$sql = "delete from admin where email = ''";
	if(mysqli_query($con, $sql))
			http_response_code(201);
	$sql = "SELECT * FROM admin  ORDER BY last_Logged_In DESC ";
	if($result = mysqli_query($con, $sql))
	{
		$c = 0;
		while($row = mysqli_fetch_assoc($result))
		{
			$reg[$c]['admin_id'] = $row['admin_id'];
			$reg[$c]['username'] = $row['username'];
			$reg[$c]['firstName'] = $row['firstName'];
			$reg[$c]['lastName'] = $row['lastName'];
			$reg[$c]['email'] = $row['email'];
			$reg[$c]['last_Logged_In'] = $row['last_Logged_In'];
			$c++;
		}
	
		echo json_encode($reg);
	}
	else
		http_response_code(404);
?>