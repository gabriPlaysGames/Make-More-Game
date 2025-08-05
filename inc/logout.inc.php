<?php

    require_once "db.php";

    $userid=$_POST["userid"];
    $userpatrimonio=$_POST["patrimonio"];

    $arrayResources=json_decode($_POST["resources"],true);
    $arrayProducts=json_decode($_POST["products"],true);
    echo "saving progress for user #", $userid, "... ";
    $exitdate= date("Y-m-d H:i:s", time());  
    $q1="UPDATE utente SET ultimoaccesso=$2,patrimonio=$3 WHERE iduser=$1";
    $data = pg_query_params($dbconn, $q1,array($userid,$exitdate,$userpatrimonio));
    //saving value for progress
    //[....,{ "id":1,"progress":9}, .....]
    for($i=0;$i<count($arrayResources); $i++){
        $temp=$arrayResources[$i];
        $q2="UPDATE risorseposseduti SET tempopgbar=$2 WHERE codrisorse=$3 AND codutente=$1";
        $data2 = pg_query_params($dbconn, $q2,array($userid,$temp["progress"],$temp["id"]));
        if($data2){
            echo "saved progressbar res";
        }else{
            echo "error progressbar res";
        }
    }
    for($i=0;$i<count($arrayProducts); $i++){
        $temp=$arrayProducts[$i];
        $q3="UPDATE prodottiposseduti SET tempopgbar=$2 WHERE codutente=$1 AND codprodotti=$3";
        $data3 = pg_query_params($dbconn, $q3,array($userid,$temp["progress"],$temp["id"]));
        if($data3){
            echo "saved progressbar prod";
        }else{
            echo "error progressbar prod";
        }
    }
    if($data){   
        echo "progress saved";
        exit();
    }else{
        echo "save progress FAILED";
        exit();
    }
    
?>
