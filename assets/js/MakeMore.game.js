function upgradeResource(res_id) {
    console.log("upgrading "+res_id+"...");

    let user_money = sessionStorage.getItem("USER_patrimonio");
    let RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));
    let res_data = RESOURCES[res_id];
    //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']

    //incremento lineare: y = base + incr * lvl
    let buycost = gameLinearProgress(res_data["costo"], res_data["costo_incr"], res_data["livello"]); //acquisto 
    let newcost = buycost + res_data["costo_incr"]; //costo prossimo acquisto
    let newamount = gameLinearProgress(res_data["produzione"], res_data["produzione_incr"], res_data["livello"]); //quantita prodotta con un ciclo completo di progressbar

    if(res_data["livello"]==10){
        console.log("max level for resource "+res_id);
        gameLog("Livello massimo raggiunto per "+res_data["nome_ris"]+"!");
        return false;
    }else if (buycost > user_money) {
        console.log("insufficient money to buy "+res_id+" (need "+buycost+")");
        gameLog("Non hai abbastanza soldi per investire in "+res_data["nome_ris"]+"!");
        $("#money").addClass("text-warning");
        setTimeout(function () {
            $("#money").removeClass("text-warning");
        }, 500);
        return false;
    }


    //aggiorna/inserisce dati in sessionStorage
    //patrimonio
    sessionStorage.setItem("USER_patrimonio", user_money - buycost);
    //livello
    res_data["livello"] += 1;
    RESOURCES[res_id] = res_data;
    sessionStorage.setItem("RESOURCES", JSON.stringify(RESOURCES));

    //aggiorna elementi pagina
    if (res_data["livello"]==1) {
        $('#RES_progress_'+res_data["id_ris"]).text("Avvio produzione...");        
    }
    if(res_data["livello"]<10){
        $("#RES_cost_"+res_data["id_ris"]).text("Potenzia "+newcost+" $").addClass("text-success");
        $("#RES_cost_"+res_data["id_ris"]).parent().attr("data-buy-cost", newcost);
        $("#RES_level_"+res_data["id_ris"]).text("(Livello "+(res_data["livello"])+")").addClass("text-success");
    }else{ //risorsa potenziata al massimo(10)
        $("#RES_cost_"+res_data["id_ris"]).text("Potenziata al massimo").addClass("text-success");
        $("#RES_cost_"+res_data["id_ris"]).parent().attr("data-buy-cost", "MAX");
        $("#RES_level_"+res_data["id_ris"]).text("(Livello "+(res_data["livello"])+" MAX)").addClass("text-success");
    }
    $('#RES_progress_'+res_data["id_ris"]).removeClass("bg-secondary");
    $('#RES_progress_'+res_data["id_ris"]).addClass("bg-success");
    $("#RES_amount_"+res_data["id_ris"]).text("+"+newamount).addClass("text-success");
    $("#money").text(sessionStorage.getItem("USER_patrimonio")).addClass("text-danger");
    updateBuyButtons();

    //color animation
    setTimeout(function () {
        $("#RES_cost_"+res_data["id_ris"]).removeClass("text-success");
        $("#RES_amount_"+res_data["id_ris"]).removeClass("text-success");
        $("#RES_level_"+res_data["id_ris"]).removeClass("text-success");
        $("#money").removeClass("text-danger");
    }, 500);

    gameLog("Hai investito "+buycost+" $ nella risorsa "+res_data["nome_ris"]);

    //aggiorna/inserisce dati nel db anche se chiudi la pagina
    saveResourceUpgrade(res_data["id_ris"], res_data["livello"]);
}

function sellResource(res_id, res_amount) {//res_amount=quantita scelta da vendere
    if (res_amount <= 0) return false;

    console.log("selling "+res_amount+" unit/s of "+res_id);

    let user_money = parseInt(sessionStorage.getItem("USER_patrimonio"));
    let RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));
    let res_data = RESOURCES[res_id];
    //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']

    let sellvalue = res_data["valore"] * res_amount;
    let newstock = res_data["magazzino"] - res_amount;//quantita magazzino dopo vendita >=0
    
    if(newstock<0){
        console.log("not enough "+res_id+" in stock (need "+res_amount+")");
        gameLog("Non possiedi abbastanza "+res_data["nome_ris"]+" da vendere!");
        $("#RES_stock_"+res_data["id_ris"]).addClass("text-warning");
        setTimeout(function () {
            $("#RES_stock_"+res_data["id_ris"]).removeClass("text-warning");
        }, 500);
        return false;
    }

    //aggiorna/inserisce dati in sessionStorage
    //patrimonio
    sessionStorage.setItem("USER_patrimonio", user_money + sellvalue);
    //livello
    res_data["magazzino"]=newstock;
    RESOURCES[res_id] = res_data;
    sessionStorage.setItem("RESOURCES", JSON.stringify(RESOURCES));

    //aggiorna elementi pagina
    $("#RES_stock_"+res_data["id_ris"]).text("Magazzino: "+res_data["magazzino"]).addClass("text-danger");
    $("button[name*='sell_btn'][data-id-ris*='"+res_id+"']").attr("data-sell-amount", 1);
    $("#RES_sell_amount_"+res_data["id_ris"]).attr("max", res_data["magazzino"]).val(1);
    $("#money").text(sessionStorage.getItem("USER_patrimonio")).addClass("text-success");
    updateBuyButtons();

    //color animation
    setTimeout(function () {
        $("#RES_stock_"+res_data["id_ris"]).removeClass("text-danger");
        $("#money").removeClass("text-success");
    }, 500);

    gameLog("Hai venduto "+res_amount+" unità di "+res_data["nome_ris"]+", guadagni "+sellvalue+" $!");

    //aggiorna/inserisce dati nel db anche se chiudi la pagina
    saveResourceSell(res_data["id_ris"], res_data["magazzino"]);
}

//funzioni per bottoni prodotti 
//acquisto prodotto=>non esiste la tupla in prodottiposseduti(db)
function buyProduct(prod_id) {
    console.log("buying "+prod_id+"...");

    let user_money = sessionStorage.getItem("USER_patrimonio");
    let PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    let prod_data = PRODUCTS[prod_id];
    //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']

    if (prod_data["progress"] != "comprare") {
        gameLog("Possiedi già il Blueprint per "+prod_data["nome_prod"]);
        return false;
    }

    let buycost = parseInt(prod_data["costo_prod"]);//acquisto 
    
    if (buycost > user_money) {
        console.log("insufficient money to buy "+prod_id+" (need "+buycost+")");
        gameLog("Non hai abbastanza soldi per acquistare il Blueprint per "+prod_data["nome_prod"]+"!");
        
        $("#money").addClass("text-warning");
        setTimeout(function () {
            $("#money").removeClass("text-warning");
        }, 500);
        return false;
    }

    //aggiorna/inserisce dati in sessionStorage
    //patrimonio
    sessionStorage.setItem("USER_patrimonio", user_money - buycost);
    prod_data["progress"]=0;
    PRODUCTS[prod_id] = prod_data;
    sessionStorage.setItem("PRODUCTS", JSON.stringify(PRODUCTS));

    //aggiorna db
    saveProductBuy(prod_data["id_prod"]);

    //aggiorna elementi pagina
    $("#money").text(sessionStorage.getItem("USER_patrimonio")).addClass("text-danger");
    updateBuyButtons();
    updateProdList();
    updateProdSection();

    //color animation
    setTimeout(function () {
        $("#money").removeClass("text-danger");
    }, 500);

    gameLog("Hai acquistato a "+buycost+" $ il Blueprint per "+prod_data["nome_prod"]);
}

//creazione prodotto=>esiste la tupla in prodottiposseduti(db) e richiede un numero di risorse
function craftProduct() {
    const prod_id = $('#productSection').attr("data-selected-prod");
    if (prod_id == "null") {
        console.log("no product to craft");
        return;
    }

    console.log("crafting a unit of "+prod_id);

    let BLUEPRINTS = JSON.parse(sessionStorage.getItem("BLUEPRINTS"));
    let prod_blueprint = BLUEPRINTS[prod_id];
    let PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    let prod_data = PRODUCTS[prod_id];
    //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']
    let RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));
    //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']



    if(prod_data["progress"]=="comprare"){//da comprare 
        console.log(prod_id+" blueprint not owned");
        gameLog("Non possiedi il Blueprint per produrre "+prod_data["nome_prod"]+"!");

        $("#blueprint_btn_"+prod_id).addClass("text-warning");
        setTimeout(function () {
            $("#blueprint_btn_"+prod_id).removeClass("text-warning");
        }, 500);

    return false;
    }else{//o qualche prodotto gia' in costruzione(MAX 1)
        for (let prod_id in PRODUCTS) {
            let prod_data=PRODUCTS[prod_id];//loop sui prodotti
            if(prod_data["progress"]>0){
                console.log("u are already making "+prod_id);
                gameLog("Gia' in costruzione il prodotto "+prod_data["nome_prod"]+"!");
                return false;
            }
        }
    }

    var craftable=true;
    var gameLogText = "Ti mancano ";

    for (let res_id in prod_blueprint) {//controllo magazzino
        let res_required = prod_blueprint[res_id];
        let res_data = RESOURCES[res_id];
        if(res_required>res_data["magazzino"]){//non possiede abbastanza risorse
            console.log("not enough "+res_id+" for "+prod_id+" (need "+res_required+")");
            gameLogText+=(res_required-res_data["magazzino"])+" "+res_data["nome_ris"]+", ";

            //colore su magazzini risorse mancanti
            $("#RES_stock_"+res_data["id_ris"]).addClass("text-warning");
            setTimeout(function () {
                $("#RES_stock_"+res_data["id_ris"]).removeClass("text-warning");
            }, 2000);
            craftable=false;
        }
    }

    if(craftable){//se possiedo tutte le risorse per costruire il prodotto
        
        $("#productSection").attr("data-prod-completed", "false");
        gameLogText = "Hai utilizzato ";
        for (let res_id in prod_blueprint) {//levo dal magazzino
            let res_amount=prod_blueprint[res_id];
            let res_data=RESOURCES[res_id];
    
            let newstock = res_data["magazzino"] - res_amount;//quantita magazzino dopo costruzione >=0
            gameLogText+=res_amount+" "+res_data["nome_ris"]+", ";

            //aggiorna/inserisce dati in sessionStorage
            res_data["magazzino"]=newstock;
            //prod_data["progress"]=0;
            RESOURCES[res_id] = res_data;

            //aggiorna dati nel db 
            saveResourceStock(res_data["id_ris"], res_data["magazzino"]);

            //aggiorna elementi pagina
            $("#RES_stock_"+res_data["id_ris"]).text("Magazzino: "+res_data["magazzino"]).addClass("text-danger");

            //color animation
            setTimeout(function () {
                $("#RES_stock_"+res_data["id_ris"]).removeClass("text-danger");
            }, 500);

        }
        //aggiorna tutti i valori nel sessionStorage
        prod_data["progress"]=1;
        PRODUCTS[prod_id] = prod_data;
        sessionStorage.setItem("PRODUCTS", JSON.stringify(PRODUCTS));
        sessionStorage.setItem("RESOURCES", JSON.stringify(RESOURCES));

        updateProdList();
        updateProdSection();
        startProductProgress(); //avvia progressbar
        $("#prodProgressbar").text("Avvio produzione...");
        
    }
    
    gameLog(gameLogText.slice(0, -2)+" per realizzare "+prod_data["nome_prod"]);

}

//vendita prodotto=>esiste la tupla in prodottiposseduti(db) e si attiva quando finisce progressbar
function sellProduct() {
    const prod_id = $('#productSection').attr("data-selected-prod");
    if (prod_id == "null") {
        console.log("no product to sell");
        return;
    }
    $("#productSection").attr("data-prod-completed", "null");
    console.log("selling a unit of "+prod_id);

    let user_money = parseInt(sessionStorage.getItem("USER_patrimonio"));
    let PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    let prod_data = PRODUCTS[prod_id];
    //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']

    let sellvalue = prod_data["valore_prod"];

    //aggiorna/inserisce dati in sessionStorage
    //patrimonio
    sessionStorage.setItem("USER_patrimonio", user_money + sellvalue);
    prod_data["progress"]=0;
    PRODUCTS[prod_id] = prod_data;
    sessionStorage.setItem("PRODUCTS", JSON.stringify(PRODUCTS));

    //aggiorna db
    saveProductSell(prod_data["id_prod"]);

    //aggiorna elementi pagina
    $("#money").text(sessionStorage.getItem("USER_patrimonio")).addClass("text-success");
    updateBuyButtons();
    updateProdList();
    updateProdSection();

    //color animation
    setTimeout(function () {
        $("#money").removeClass("text-success");
    }, 500);

    gameLog("Hai venduto un unità di "+prod_data["nome_prod"]+", guadagni "+sellvalue+" $!");

}

// ========================================
// MATH

function gameLinearProgress(baseval, incr, lvl) {
    baseval = parseInt(baseval);
    incr = parseInt(incr);
    lvl = parseInt(lvl);
    return baseval + (incr * lvl);
}