<?php

    require_once 'db.php';

    $res = array();
    $res['msg'] = "";
    
    $user=$_POST['user'];
    $pwdlog=$_POST['pwd'];

    if(empty($user) || empty($pwdlog)) {
        $res['msg'] = "campivuoti";
        echo json_encode($res);
        exit();

    } else {
        $query="SELECT * FROM utente WHERE username=$1";
        $result = pg_query_params($dbconn, $query, array($user));
        $tuple=pg_fetch_array($result, null, PGSQL_ASSOC);
        if(!$tuple){
            $res['msg'] = "deviregistrarti";
            echo json_encode($res);
            exit();
        }else{
                if(password_verify($pwdlog, $tuple["passw"])){
                    
                    //inizia sessione
                    $res['userid'] = $tuple["iduser"];
                    $res['username'] = $tuple["username"];
                    $res['patrimonio'] = $tuple["patrimonio"];
                    $res['ultimoAccesso'] = $tuple["ultimoaccesso"];
                    $res['msg'] = "success";

                    echo json_encode($res);
                    exit();
                } else{
                    $res['msg'] = "passwordsbagliata";
                    echo json_encode($res);
                    exit();
                }
        }
    }

?>