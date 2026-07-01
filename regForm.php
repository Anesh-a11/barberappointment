<?php 
include_once("dbConnect.php");

$role=$_POST["admin"]=='on' ? 'Admin' : 'User';
$nama=$_POST["nama"];
$email=$_POST["email"];
$pass1=$_POST["pass1"];
$pass2=$_POST["pass2"];

    $sql1 = "SELECT * FROM user WHERE email='$email'";
    $result1= mysqli_query($conn, $sql1);
    $row1 = mysqli_fetch_array($result1, MYSQLI_ASSOC);
    $count1 = mysqli_num_rows($result1);
    if ($count1 < 1) {
       
        $query="INSERT INTO user (email,password,role) VALUES ('$email','$pass1','$role')";
        $run_query=mysqli_query($conn,$query);
        if($run_query){
    
            $sql = "SELECT * FROM user WHERE email='$email'";
            $result = mysqli_query($conn, $sql);
            $row = mysqli_fetch_array($result, MYSQLI_ASSOC);
            $count = mysqli_num_rows($result);
            $userId = $row['id'];
         
            $query1="INSERT INTO profile (user_id,nama) VALUES ('$userId','$nama')";
            $run_query1=mysqli_query($conn,$query1);
            if($run_query1){
                    echo "
                        <script type='text/javascript'>
                          alert('Register Success');
                    window.location.href ='index.php';
                    </script>";
            }
            else{
                echo "
                      <script type='text/javascript'>
                       alert('Error Register');
                  window.location.href ='index.php';
                </script>";
            }
        }
        else{
              echo "
              <script type='text/javascript'>
              alert('Error Register');
          window.location.href ='index.php';
        </script>";
        }
    }
    else{
            echo "
            <script type='text/javascript'>
            alert('Email Already Be Used');
        window.location.href ='index.php';
    </script>";
    }

?>