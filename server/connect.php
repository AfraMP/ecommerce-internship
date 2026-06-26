<?php

	    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: POST, GET, DELETE, PUT, PATCH, OPTIONS');
        header('Access-Control-Allow-Headers: token, Content-Type');
        header('Access-Control-Max-Age: 1728000');
        header('Content-Length: 0');
        header('Content-Type: text/plain');
        die();
    }

    header('Access-Control-Allow-Origin: *');
    header('Content-Type: application/json');

    $ret = [
        'result' => 'OK',
    ];
    
    

  
	define('serverName',"localhost");
	define('userNam',"root");
	define('password','');
	define('dbName',"project");

	
	function connect(){
		$conn=mysqli_connect(serverName,userNam,password,dbName);
		if($conn){
			mysqli_set_charset($conn, "utf8");
			
			return $conn;
		}
		else
			die("Connection is failed: ".mysqli_connect_error());
	}
$con = connect();