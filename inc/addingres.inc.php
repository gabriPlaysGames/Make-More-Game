<?php

    require_once "db.php";

    $userid=$_POST["userid"];
    $resid=$_POST["res_id"];
    $resmagazzino=$_POST["magazzino"];

    //ultimo accesso
    $actiondate=date("Y-m-d H:i:s", time());
    $q1="UPDATE utente SET ultimoaccesso=$2 WHERE iduser=$1";
    $data = pg_query_params($dbconn, $q1,array($userid,$actiondate));
    //salvataggio magazzino
    $q2="UPDATE risorseposseduti SET quantita=$2 WHERE codutente=$1 AND codrisorse=$3";
    $data2=pg_query_params($dbconn, $q2,array($userid,$resmagazzino,$resid));
    if($data && $data2){   
        echo "adding resource progress saved";
        exit();
    }else{
        echo "adding resource save progress FAILED";
        exit();
    }
    
?>