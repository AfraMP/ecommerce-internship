<?php
    require '../connect.php';
	$Category = [];
	$sql = "SELECT * FROM category";
	if($result = mysqli_query($con, $sql))
	{
		$c = 0;
		while($row = mysqli_fetch_assoc($result))
		{
			$Category[$c]['Category_ID'] = $row['Category_ID'];
			$Category[$c]['Category'] = $row['Category'];
			$c++;
		}
	
		echo json_encode($Category);
	}
	else
		http_response_code(404);
?>