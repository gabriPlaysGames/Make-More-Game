<?php

    require_once 'db.php';

    $userid = $_GET['userid'];
  
    $q1="SELECT
	        id_risorsa as id_ris,
	        nomerisorsa as nome_ris,
	        costo,
	        costoincremento as costo_incr,
	        valore,
	        risorse.quantita as produzione,
	        quantitaincremento as produzione_incr,
	        tempo,
	        p.quantita as magazzino,
	        livello,
	        tempopgbar as progress
        FROM risorse
        LEFT JOIN (
	        SELECT *
            FROM risorseposseduti
            WHERE codutente = $1
            ) AS p
        ON id_risorsa = codrisorse
        ORDER BY id_ris";
    $result = pg_query_params($dbconn, $q1, array($userid));
    $resources=array();
    while($row = pg_fetch_array($result, null, PGSQL_ASSOC)){

        $resource_data=[
            'id_ris' => $row['id_ris'],
            'nome_ris'=> $row['nome_ris'],
            'costo'=> intval($row['costo']),
            'costo_incr'=> intval($row['costo_incr']),
            'valore'=> intval($row['valore']),
            'produzione'=> intval($row['produzione']),
            'produzione_incr'=> intval($row['produzione_incr']),
            'tempo'=> intval($row['tempo']),
            'magazzino'=> intval($row['magazzino']),
            'livello'=> intval($row['livello']),
            'progress'=> intval($row['progress'])
        ];
        $resources["res_".$row['id_ris']]= $resource_data;
    }
    echo json_encode($resources);
    exit();
    
?>