<?php

    require_once "db.php";

    $userid=$_POST["userid"];
    $resid=$_POST["res_id"];
    $usermag=$_POST["magazzino"];
    $userpatrimonio=$_POST["patrimonio"];

    //echo "saving upgrading progress for user #", $userid, "... ";
    $actiondate=date("Y-m-d H:i:s", time());  
    $q1="UPDATE utente SET ultimoaccesso=$2 , patrimonio=$3 WHERE iduser=$1";
    $data = pg_query_params($dbconn, $q1,array($userid,$actiondate,$userpatrimonio));
    //upgrade risorsa
    $q2="UPDATE risorseposseduti SET quantita=$3 WHERE codrisorse=$2 AND codutente=$1";
    $data2 = pg_query_params($dbconn, $q2,array($userid,$resid,$usermag));
    if($data && $data2){   
        echo "selling progress saved";
        exit();
    }else{
        echo "selling save progress FAILED";
        exit();
    }
    
?>