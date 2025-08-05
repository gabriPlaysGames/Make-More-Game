<?php

    require_once 'db.php';

    $userid = $_GET['userid'];
  
    $q1="SELECT
            idprodotto AS id_prod,
            nomeprodotto AS nome_prod,
            costo,
            valore,
            tempo,
            tempopgbar AS progress
        FROM prodotti
        LEFT JOIN (
            SELECT *
            FROM prodottiposseduti
            WHERE codutente=$1) AS p
        ON idprodotto=codprodotti
        ORDER BY idprodotto";
    $result = pg_query_params($dbconn, $q1, array($userid));
    $products=array();
    while($row = pg_fetch_array($result, null, PGSQL_ASSOC)){

        $progress="comprare";
        if($row['progress']!=null)$progress=intval($row['progress']);//valore intero se il prodotto e' stato comprato

        $product_data=[
            'id_prod' => $row['id_prod'],
            'nome_prod'=> $row['nome_prod'],
            'costo_prod'=> intval($row['costo']),
            'valore_prod'=> intval($row['valore']),
            'tempo_prod'=> intval($row['tempo']),
            'progress' => $progress 
        ];
        $products["prod_".$row['id_prod']]=$product_data;
    }
    echo json_encode($products);
    exit();
    
?>