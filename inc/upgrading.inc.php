<?php

    require_once "db.php";

    $userid=$_POST["userid"];
    $resid=$_POST["res_id"];
    $reslvl=$_POST["livello"];
    $userpatrimonio=$_POST["patrimonio"];

    //echo "saving upgrading progress for user #", $userid, "... ";
    $actiondate=date("Y-m-d H:i:s", time());  
    $q1="UPDATE utente SET ultimoaccesso=$2 , patrimonio=$3 WHERE iduser=$1";
    $data = pg_query_params($dbconn, $q1,array($userid,$actiondate,$userpatrimonio));
    //upgrade risorsa
    $q2="INSERT INTO risorseposseduti(codrisorse, codutente, livello) VALUES ($2,$1,$3) 
            ON CONFLICT ON CONSTRAINT const_ins_rep DO UPDATE  SET livello=$3";
    $data2 = pg_query_params($dbconn, $q2,array($userid,$resid,$reslvl));
    if($data && $data2){   
        echo "resource progress saved";
        exit();
    }else{
        echo "resource save progress FAILED";
        exit();
    }
    
?>
