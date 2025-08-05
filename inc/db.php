<?php
    $dbconn=pg_connect("
    host=localhost
    port=1499
    dbname=MakeMore
    user=postgres
    password=biar
    ")or die("Could not connect:".pg_last_error());
?>