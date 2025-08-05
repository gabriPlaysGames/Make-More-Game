function login() {

    console.log("logging in...");

    //disattiva bottone mentre verifica login
    $(":submit").prop('disabled', true);
    //raccogli dati da form
    var data = $('#formLogin').serialize();
    //pulisci spazio di stampa
    $('#print').text("Accesso in corso");
    $('#print').removeClass("text-danger");
    $('#print').removeClass("text-success");

    //richiesta di accesso Ajax
    $.ajax({
        url: 'inc/login.inc.php',
        type: 'POST',
        data: data
    }).done(function(res) {
        
        console.log("ajax response received");
        res = JSON.parse(res);

        switch (res['msg']) {
            //errors
            case 'deviregistrarti':
                $('#print').text("Account non trovato");
                $('#print').addClass("text-danger");
                $('#user').addClass("border-danger");
                $('#pwd').addClass("border-danger");
                return false;
            case 'campivuoti':
                $('#print').text("Inserire dei dati");
                $('#print').addClass("text-danger");
                $('#user').addClass("border-danger");
                $('#pwd').addClass("border-danger");
                return false;
            case 'passwordsbagliata':
                $('#print').text("Password errata");
                $('#print').addClass("text-danger");
                $('#pwd').addClass("border-danger");
                return false;
            //success
            case 'success':
                console.log("login done. downloading user data...");
                $('#print').text("Accesso effettuato");
                $('#print').addClass("text-success");
                //download in sessionStorage
                sessionStorage.setItem("USER_userid", res['userid']);
                sessionStorage.setItem("USER_username", res['username']);
                sessionStorage.setItem("USER_patrimonio", res['patrimonio']);
                sessionStorage.setItem("USER_ultimoAccesso", lastAccess(res['ultimoAccesso']));
                //sessionStorage.setItem("DEBUG_tempoOffline", offlineTime(res['ultimoAccesso']));
                //sessionStorage.setItem("DEBUG_dataAccesso", new Date()); //debug

                console.log("user data downloaded in sessionStorage");
                location.replace("fabbrica");
                return true;
            default:
                alert(res);
                break;
        }

    }).fail(function() {
        console.log("AJAX login error");
    }).always(function() {
        //riattiva bottone in ogni caso
        $(":submit").prop('disabled', false);
    });

}

function register() {

    console.log("logging in...");

    $(":submit").prop('disabled', true);

    var data=$('#formReg').serialize();
    $('#print').text("Registrazione in corso");
    $('#print').removeClass("text-danger");
    $('#print').removeClass("text-success");

    $.ajax({
        url: 'inc/reg.inc.php',
        type:'POST',
        data: data,
    }).done(function(res) {
        
        console.log("ajax response received");
         
        switch (res) {
            //error
        case "campivuoti":
            $('#print').text("Inserire dei dati");
            $('#print').addClass("text-danger");
            $('#user').addClass("border-danger");
            $('#pwd').addClass("border-danger");
            $('#pwdconf').addClass("border-danger");
            return false;
        case "emailuserinvalidi":
            $('#print').text("Email e user non validi");
            $('#print').addClass("text-danger");
            $('#email').addClass("border-danger");
            $('#user').addClass("border-danger");
            return false;
        case "userinvalido":
            $('#print').text("Username non valido");
            $('#print').addClass("text-danger");
            $('#user').addClass("border-danger");
            return false;
        case "emailinvalida":
            $('#print').text("Email non valida");
            $('#print').addClass("text-danger");
            $('#email').addClass("border-danger");
            return false;
        case "controllapwd":
            $('#print').text("Le password non corrispondono");
            $('#print').addClass("text-danger");
            $('#pwd').addClass("border-danger");
            $('#pwdconf').addClass("border-danger");
            return false;
        case "usernameoccupato":
            $('#print').text("Username già esistente");
            $('#print').addClass("text-danger");
            $('#user').addClass("border-danger");
            return false;
        case "emailgiausata":
            $('#print').text("Questa email è stata già usata");
            $('#print').addClass("text-danger");
            $('#email').addClass("border-danger");
            return false;
        case "insertfail":
            $('#print').text("Registrazione fallita");
            $('#print').addClass("text-danger");
        //success
        case 'success':
            $('#print').text("Registrazione effettuata con successo");
            $('#print').addClass("text-success");
            location.replace("login");
            return true;
        default:
            alert(res);
            break;
    }
}).fail(function() {
    console.log("AJAX registration error");
}).always(function() {
    //riattiva bottone in ogni caso
    $(":submit").prop('disabled', false);
});
}

function logoff() {

    console.log("logging off...");
    saveGame();

    sessionStorage.clear();
    console.log("logoff complete, session clear");

    alert("Salvataggio completato");
    location.replace("../");
}

function downloadResources(){

    console.log("ajax getting resources...");
    var result = false;

    $.ajax({
        url: 'inc/resources.inc.php',
        type: 'GET',
        data: {"userid": sessionStorage.getItem("USER_userid")},
        async: false
    }).done(function(resources) {

        sessionStorage.setItem("RESOURCES", resources);
        //risorse in sessionStorage
        
        console.log("resources downloaded in sessionStorage");
        result = true;

    }).fail(function() {
        console.log("AJAX resources error");
    });
    return result;
}

function downloadProducts(){

    console.log("ajax getting products...");
    var result = false;

    $.ajax({
        url: 'inc/products.inc.php',
        type: 'get',
        data: {"userid": sessionStorage.getItem("USER_userid")},
        async: false
    }).done(function(products) {

        sessionStorage.setItem("PRODUCTS", products);
        //prodotti in sessionStorage

        console.log("products downloaded in sessionStorage");
        result = true;

    }).fail(function() {
        console.log("AJAX products error");
    });
    return result;
}

function downloadBlueprints(){

    console.log("ajax getting products composition...");
    var result = false;

    $.ajax({
        url: 'inc/compproducts.inc.php',
        type: 'get',
        async: false
    }).done(function(blueprints) {

        sessionStorage.setItem("BLUEPRINTS", blueprints);
        //prodotti in sessionStorage

        console.log("products composition downloaded in sessionStorage");
        result = true;

    }).fail(function() {
        console.log("AJAX products composition error");
    });
    return result;
}

function saveGame() {
    
    console.log("saving progress...");

    if (navigator.sendBeacon) {
        let data=new FormData();
        
        //progresso risorse
        var resourcesProgress=[];
        for (const [res_id, res_data] of Object.entries(JSON.parse(sessionStorage.getItem("RESOURCES")))) {
            //RESOURCES['res_id'] = res_data;
            //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']
            resourcesProgress.push({ "id": parseInt(res_data["id_ris"]),"progress": parseInt(res_data["progress"])});
        }

        //progresso prodotti
        var productsProgress=[];
        for (const [prod_id, prod_data] of Object.entries(JSON.parse(sessionStorage.getItem("PRODUCTS")))) {
            //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']
            if(prod_data["progress"]>0){
                productsProgress.push({ "id": parseInt(prod_data["id_prod"]),"progress": parseInt(prod_data["progress"])});
            }
        }

        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('patrimonio', sessionStorage.getItem("USER_patrimonio"));
        data.append('resources', JSON.stringify(resourcesProgress));
        data.append('products', JSON.stringify(productsProgress));
        
        navigator.sendBeacon('inc/logout.inc.php',data);
    }

}

function saveResourceUpgrade(id_ris,livello) {
    //aggiorna/inserisce acquisto risorsa e patrimonio
    if (navigator.sendBeacon) {
        console.log("sending upgrading data to db for res: "+id_ris);
        let data=new FormData();
        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('patrimonio', sessionStorage.getItem("USER_patrimonio"));
        data.append('res_id', id_ris);
        data.append('livello', livello); //livello corrente
        navigator.sendBeacon('inc/upgrading.inc.php',data);
    }
}

function saveResourceSell(id_ris,magazzino) {
    //aggiorna magazzino di una risorsa e patrimonio utente
    if (navigator.sendBeacon) {
        console.log("sending selling data to db for res: "+id_ris);
        let data=new FormData();
        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('patrimonio', sessionStorage.getItem("USER_patrimonio"));
        data.append('res_id', id_ris);
        data.append('magazzino', magazzino);//nuova quantita
        navigator.sendBeacon('inc/selling.inc.php',data);
    }
}

function saveResourceStock(id_ris,magazzino) {
    //aggiorna solo magazzino di una risorsa
    if(navigator.sendBeacon) {
        let data=new FormData();
        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('res_id', id_ris);
        data.append('magazzino',magazzino);//magazzino corrente
        navigator.sendBeacon('inc/addingres.inc.php',data);
    }
}

function saveProductBuy(id_prod) {
    //aggiorna/inserisce dati nel db anche se chiudi la pagina
    if (navigator.sendBeacon) {
        let data=new FormData();
        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('patrimonio', sessionStorage.getItem("USER_patrimonio"));
        data.append('prod_id', id_prod);
        navigator.sendBeacon('inc/buyproduct.inc.php',data);
    }    
}

function saveProductSell(id_prod) {
    //aggiorna/inserisce dati nel db
    if (navigator.sendBeacon) {
        let data=new FormData();
        data.append('userid', sessionStorage.getItem("USER_userid"));
        data.append('patrimonio', sessionStorage.getItem("USER_patrimonio"));
        data.append('prod_id', id_prod);
        navigator.sendBeacon('inc/sellproduct.inc.php',data);
    } 
}

function lastAccess(lastAccess) {
    if (lastAccess == null) return -1;
    return new Date(lastAccess);

}

function offlineTime(lastOnline) {
    if(lastOnline == -1) return -1;
    return Math.round((new Date() - new Date(lastOnline))/1000);
}
