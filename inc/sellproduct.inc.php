<?php

    require_once "db.php";

    $userid=$_POST["userid"];
    $prodid=$_POST["prod_id"];
    $userpatrimonio=$_POST["patrimonio"];

    //echo "saving upgrading progress for user #", $userid, "... ";
    $actiondate=date("Y-m-d H:i:s", time());  
    $q1="UPDATE utente SET ultimoaccesso=$2 , patrimonio=$3 WHERE iduser=$1";
    $data = pg_query_params($dbconn, $q1,array($userid,$actiondate,$userpatrimonio));
    //compri risorsa
    $q2="UPDATE prodottiposseduti SET tempopgbar=0 WHERE codutente=$1 AND codprodotti=$2";//progress=0
    $data2 = pg_query_params($dbconn, $q2,array($userid,$prodid));
    if($data && $data2){   
        echo "selling product progress saved";
        exit();
    }else{
        echo "selling product save progress FAILED";
        exit();
    }
    