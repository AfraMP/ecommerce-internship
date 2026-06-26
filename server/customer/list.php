<?php
    require '../connect.php';
	$reg = [];
	$sql = "SELECT * FROM customer";
	if($result = mysqli_query($con, $sql))
	{
		$c = 0;
		while($row = mysqli_fetch_assoc($result))
		{
			$reg[$c]['id'] = $row['id'];
			$reg[$c]['username'] = $row['username'];
			$reg[$c]['firstName'] = $row['firstName'];
			$reg[$c]['lastName'] = $row['lastName'];
			$reg[$c]['email'] = $row['email'];
			$reg[$c]['password'] = $row['password'];
			$c++;
		}
	
		echo json_encode($reg);
	}
	else
		http_response_code(404);
?>