<?php
$con=mysqli_connect('localhost','root','','ecommerce');
if($con != false){
    echo'ghhhhhh';
}
else{
    echo'failedddddddddddddddddddddd';
}


if($_SERVER['REQUEST_METHOD']=='POST'){
    
    $email = $_POST['email'];
    $pass = $_POST['pass'];
$query="INSERT INTO `users` (`id`, `email`, `password`) VALUES (NULL, '$email', '$pass');";
mysqli_query($con,$query);
echo'insertesddddddddddddddddd';
die();
}