<?php

    require_once 'db.php';

    $username=$_POST['user'];
    $email=$_POST['email'];
    $pwd1=$_POST['pwd'];
    $pwd2=$_POST['pwdconf'];
    $initialmoney=100; //patrimonio iniziale
    
    if(empty($username) || empty($email) || empty($pwd1) || empty($pwd2) ){
        echo "campivuoti";
        exit();
    }else if(!filter_var($email,FILTER_VALIDATE_EMAIL) && !preg_match("/^[a-zA-Z0-9]+$/", $username)){
        echo "emailuserinvalidi";
        exit();
    }else if(!preg_match("/^[a-zA-Z0-9]+$/", $username)){
        echo "userinvalido";
        exit();
    }else if(!filter_var($email,FILTER_VALIDATE_EMAIL)){
        echo "emailinvalida";
        exit();
    }elseif($pwd1 !== $pwd2){
        echo "controllapwd";
        exit();
    }else{
        $q1="SELECT * FROM utente WHERE username=$1";
        $result=pg_query_params($dbconn, $q1, array($username));
        if ($tuple=pg_fetch_array($result, null, PGSQL_ASSOC)) {
            echo "usernameoccupato";
            exit();
        }else{
            $q2="SELECT * FROM utente WHERE email=$1";
            $result=pg_query_params($dbconn, $q2, array($email));
            if ($tuple=pg_fetch_array($result, null, PGSQL_ASSOC)) {
                echo "emailgiausata";
                exit();
            }else{
                
                //inserimento nella tabella utente 
                $hashpwd= password_hash($pwd1, PASSWORD_DEFAULT);
                $q4="INSERT INTO utente (username, email, passw, patrimonio) VALUES ($1,$2,$3,$4)";
                $data = pg_query_params($dbconn, $q4,array($username,$email,$hashpwd,$initialmoney));
                if ($data) {
                    echo "success";
                    exit();
                }else{
                    echo "insertfail";
                    exit();
                }
            }
        }
    }
?>