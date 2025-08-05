<?php

    require_once 'db.php';

    $q1="SELECT codprodotto id_prod,codrisorsa id_ris,quantita FROM composizione ORDER BY id_prod ASC ";
    $result = pg_query($dbconn, $q1);
    $blueprints=array();
    while($row = pg_fetch_array($result, null, PGSQL_ASSOC)){
        if(!array_key_exists("prod_".$row['id_prod'], $blueprints)){
            $blueprints["prod_".$row['id_prod']]=array();
        }
        $prod_resources=array('res_'.$row['id_ris'] => intval($row['quantita']));

        $blueprints["prod_".$row['id_prod']]=array_merge($blueprints["prod_".$row['id_prod']],$prod_resources);
        
    }
    echo json_encode($blueprints);
    exit();
    
?>