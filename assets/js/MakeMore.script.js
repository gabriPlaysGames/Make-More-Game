$(document).ready(function() {

    //controllo utente autenticato (aggiunge info in top-right)
    if(!loadPlayerInfo()) return false;

    //risorse 
    if(!downloadResources()) $('#resourceList').text("Errore nel download delle Risorse");
    else {
        buildResourceList();
        loadResourcesProgress();
        startResourceProgress();
        addResourceButtonsEventHandler();
        updateBuyButtons();
        updateSellButtons();
    }

    //prodotti
    if(!downloadProducts() || (!downloadBlueprints())) $('#productScroll').text("Errore nel download dei Prodotti");
    else{
        buildProductList();
        loadProductProgress();
        startProductProgress();
        updateProdList();
        updateProdSection();
        updateCraftButtonList();
        addProductButtonsEventHandler();
        updateBuyButtons();
    }
    
    $('#content').prop("hidden", false);

})

window.onbeforeunload = function(e) {
    //ultimo accesso pagina(per refresh)
    sessionStorage.setItem("USER_ultimoAccesso", new Date());

    //se utente autenticato (sessionStorage non vuota) avviso chiudi/refresh
    if (sessionStorage.getItem("USER_userid")) {
        e.returnValue = 'onbeforeunload';
        saveGame();
    }
};

function loadPlayerInfo() {
    if (sessionStorage.getItem("USER_userid")) {
        console.log("user authenticated. adding info...");

        $('#username').text("Fabbrica di "+sessionStorage.getItem("USER_username"));
        $('#userid').text("#"+sessionStorage.getItem("USER_userid"));
        $('#money').text(sessionStorage.getItem("USER_patrimonio"));
        if (sessionStorage.getItem("USER_ultimoAccesso") == -1)
            gameLog("Benvenuto a Make More!");
        else
            gameLog("Sei stato offline per "+offlineTime(sessionStorage.getItem("USER_ultimoAccesso"))+" secondi");
        $('#logoff').prop('disabled', false);
        
        console.log("added user info");
        return true;
    }
    return false;
}

function buildResourceList() {
    console.log("building resources view...");

    for (const [res_id, res_data] of Object.entries(JSON.parse(sessionStorage.getItem("RESOURCES")))) {
        //RESOURCES['res_id'] = res_data;
        //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']

        //dati giocatore risorse
        let user_res_up_cost = "MAX";
            if(res_data["livello"] < 10) user_res_up_cost = gameLinearProgress(res_data["costo"], res_data["costo_incr"], res_data["livello"]);
        let user_res_amount = 0;
            if(res_data["livello"]) user_res_amount = gameLinearProgress(res_data["produzione"], res_data["produzione_incr"], res_data["livello"]-1);

        //elementi dinamici
        //quantità risorsa
        let RES_amount = document.createElement('span');
            RES_amount.id = "RES_amount_"+res_data["id_ris"]; //id=RES_amount_x
            RES_amount.className = "mm-font-big";
            RES_amount.append("+"+user_res_amount); //quantità risorsa ricevuta per livello a fine timer
        //livello risorsa
        let RES_level = document.createElement('small');
            RES_level.id = "RES_level_"+res_data["id_ris"]; //id=RES_level_x
            if(res_data["livello"]<10) RES_level.append("(Livello "+res_data["livello"]+")"); //livello attuale risorsa
            else RES_level.append("(Livello "+res_data["livello"]+" MAX)");
        //magazzino
        let RES_stock = document.createElement('span');
            RES_stock.id = "RES_stock_"+res_data["id_ris"]; //id=RES_stock_x
            RES_stock.append("Magazzino: "+res_data["magazzino"]); //quantità in magazzino giocatore
        //progress
        let RES_progressbar = document.createElement('div');
            RES_progressbar.id = 'RES_progress_'+res_data["id_ris"]; //id="RES_progress_x"
            RES_progressbar.name = 'progress_bar';
            RES_progressbar.setAttribute("data-id-ris", res_id);//id risorsa progress
            RES_progressbar.setAttribute("data-label", "Acquista per iniziare la produzione");
            RES_progressbar.className = "progress-bar progress-bar-striped bg-secondary rounded-1 mm-progressbar-res";
            RES_progressbar.style = "width: 100%; font-size: 15px;";
            RES_progressbar.append(RES_progressbar.getAttribute("data-label"));
        //valore potenziamento
        let RES_up_cost = document.createElement('span');
            RES_up_cost.id = "RES_cost_"+res_data["id_ris"]; //id=RES_cost_x
            if (!res_data["livello"]) RES_up_cost.append("Acquista "+user_res_up_cost+" $");
            else if (res_data["livello"]<10) RES_up_cost.append("Potenzia "+user_res_up_cost+" $");
            else RES_up_cost.append("Potenziata al massimo");
        //input quantità vendita
        let RES_sell_amount = document.createElement('input');
            RES_sell_amount.id = "RES_sell_amount_"+res_data["id_ris"]; //id=RES_sell_amount_x
            RES_sell_amount.name = "sell_input";
            RES_sell_amount.setAttribute("data-id-ris", res_id);
            RES_sell_amount.type = 'number';
            RES_sell_amount.value = 1;
            RES_sell_amount.min = 0;
            RES_sell_amount.max = res_data["magazzino"];
            RES_sell_amount.className = "dropdown-item";


        //costruzione singola cella per la risorsa
        //resource table
        let res_table = document.createElement('table');
        res_table.className = "mb-2 mm-resource";
        res_table.id = res_id;
            //main row
            let main_tr = document.createElement('tr');
            res_table.append(main_tr);

                //image column
                let td_img = document.createElement('td');
                td_img.className = "px-3";
                main_tr.append(td_img);
                    //image
                    let res_img = document.createElement('img');
                    res_img.src = '../assets/icons/'+res_id+'.png';
                    res_img.width = 80;
                    td_img.append(res_img);
                
                //data column
                let td_data = document.createElement('td');
                main_tr.append(td_data);
                    //data table
                    let data_table = document.createElement('table');
                    td_data.append(data_table);

                        //row 1: amount, name, level
                        let tr_1 = document.createElement('tr');
                        data_table.append(tr_1);
                            //VAR RES_amount
                            tr_1.append(RES_amount);
                            //name
                            let res_name = document.createElement('span');
                            res_name.className = "mm-font-big";
                            tr_1.append(res_name);
                                res_name.append(" "+res_data["nome_ris"]+" ");
                            //VAR RES_level
                            tr_1.append(RES_level);

                        //row 2: stock
                        let tr_2 = document.createElement('tr');
                        data_table.append(tr_2);
                            //VAR RES_stock
                            tr_2.append(RES_stock);

                        //row 3: progress
                        let tr_3 = document.createElement('tr');
                        data_table.append(tr_3);
                            //progressbar bg
                            let td_progress = document.createElement('td');
                            td_progress.className = "progress bg-secondary rounded-1";
                            td_progress.style = "height: 28px;";
                            tr_3.append(td_progress);
                                //VAR RES_progressbar
                                td_progress.append(RES_progressbar);

                        //row 4: buttons
                        let tr_4 = document.createElement('tr');
                        data_table.append(tr_4);
                            //buttons
                            let td_buttons = document.createElement('td');
                            tr_4.append(td_buttons);

                                //upgrade button
                                let up_btn = document.createElement('button');
                                up_btn.setAttribute("data-id-ris", res_id); //data-id-ris
                                up_btn.setAttribute("data-buy-cost", user_res_up_cost); //data-buy-cost
                                up_btn.name = 'buy_btn_res';
                                up_btn.className = "btn btn-sm btn-dark me-3 mm-res-button";
                                td_buttons.append(up_btn);
                                    //icona
                                    let up_img = document.createElement('img');
                                    up_img.src = '../assets/upgrade.png';
                                    up_img.className = "mb-1 me-1";
                                    up_img.height = 16;
                                    up_btn.append(up_img);
                                        //VAR RES_up_cost
                                        up_btn.append(RES_up_cost);

                                //sell dropdown
                                let sell_drop = document.createElement('span');
                                sell_drop.className = "dropdown";
                                td_buttons.append(sell_drop);
                                    //drop btn
                                    let drop_btn = document.createElement('button');
                                    drop_btn.setAttribute("data-toggle", "dropdown");
                                    drop_btn.className = "btn btn-sm btn-secondary mm-res-button dropdown-toggle";
                                    sell_drop.append(drop_btn);
                                        let sell_img = document.createElement('img');
                                        sell_img.src = '../assets/sell.png';
                                        sell_img.className = "mb-1 me-1";
                                        sell_img.height = 16;
                                        drop_btn.append(sell_img);
                                        drop_btn.append("Vendi 1x "+res_data["valore"]+" $"); //valore unitario vendita
                                    //dropdown menu
                                    let dropdown_menu = document.createElement('div');
                                    dropdown_menu.className = "dropdown-menu dropdown-menu-dark";
                                    sell_drop.append(dropdown_menu);
                                        //sell amount input
                                        dropdown_menu.append(RES_sell_amount);
                                        //sell button
                                        let sell_btn = document.createElement('button');
                                        sell_btn.setAttribute("data-id-ris", res_id); //data-id-ris
                                        sell_btn.setAttribute("data-sell-amount", 1); //data-sell-amount
                                        sell_btn.name = 'sell_btn';
                                        sell_btn.className = "dropdown-item text-center";
                                        dropdown_menu.append(sell_btn);
                                            sell_btn.append("Vendi");

        $('#resourceList').append(res_table);
    };

}

function buildProductList() {
    console.log("building products view...");

    var BLUEPRINTS= JSON.parse(sessionStorage.getItem("BLUEPRINTS"));
    var RESOURCES=JSON.parse(sessionStorage.getItem("RESOURCES"));

    for(const [prod_id, prod_data] of Object.entries(JSON.parse(sessionStorage.getItem("PRODUCTS")))){
        //PRODUCTS['prod_id']= prod_data;
        //prod_data= ['id_prod', 'nome_prod', 'costo', 'valore', 'tempo', 'progress'];

        let user_blueprint_own= false;
            if(prod_data["progress"]!="comprare") user_blueprint_own=true;

        //costruzione cella prodotto
        //product table
        let prod_table=document.createElement('table');
        prod_table.className= "border border-2 border-dark rounded-2 mx-auto my-2 mm-bg list-group-item list-group-item-action mm-product";
        prod_table.id=prod_id;
        prod_table.setAttribute("data-name", "prod_select");
        prod_table.setAttribute("data-prod-name", prod_data["nome_prod"]);
            let main_tr= document.createElement('tr');
            prod_table.append(main_tr);

                //image column
                let td_img= document.createElement('td');
                td_img.className= "px-3";
                main_tr.append(td_img);

                    //image
                    let prod_img=document.createElement('img');
                    prod_img.src= '../assets/icons/'+prod_id+'.png';
                    prod_img.width=64;
                    td_img.append(prod_img);
                
                //data column
                let td_data= document.createElement('td');
                main_tr.append(td_data);
                    //data_table
                    let data_table= document.createElement('table');
                    td_data.append(data_table);

                        //row 1: name
                        let tr_1= document.createElement('tr');
                        tr_1.className= "mm-font-big";
                        tr_1.append(" "+prod_data["nome_prod"]);
                        data_table.append(tr_1);

                        //row 2: blueprint resources
                        let tr_2=document.createElement('tr');
                        data_table.append(tr_2);
                            let prod_resourcelist = document.createElement('span');
                            prod_resourcelist.id = "reslist_"+prod_id; //id=reslist_prod_x
                            prod_resourcelist.style="font-size: 16px;";
                            let text="";
                            for (const [res_id, res_amount] of Object.entries(BLUEPRINTS[prod_id])){
                                let resource=RESOURCES[res_id]["nome_ris"];
                                text+=res_amount+" "+resource+", ";
                            }
                            prod_resourcelist.append(text.slice(0,-2));
                            tr_2.append(prod_resourcelist);

                        //row 3: button
                        let tr_3 = document.createElement('tr');
                        data_table.append(tr_3);
                            let blueprint_btn = document.createElement('button');
                            blueprint_btn.id = "blueprint_btn_"+prod_id; //id=blueprint_btn_prod_x
                            blueprint_btn.name = "buy_btn_prod";
                            blueprint_btn.setAttribute("data-id-prod", prod_id);
                            blueprint_btn.setAttribute("data-buy-cost", prod_data["costo_prod"]);
                            if (user_blueprint_own) blueprint_btn.setAttribute("data-buy-cost", "MAX");
                            blueprint_btn.className = "btn btn-dark btn-sm mm-blueprint-button";
                            tr_3.append(blueprint_btn);
                                blueprint_btn.append("Acquista Blueprint "+prod_data["costo_prod"]+" $");
                            if (user_blueprint_own) {
                                blueprint_btn.textContent = "Blueprint acquistato!";
                                blueprint_btn.className = "btn btn-dark btn-sm mm-blueprint-button";
                            }

        $('#productScroll').append(prod_table);
    }
}

function findProductProgress() {
    for (const [prod_id, prod_data] of Object.entries(JSON.parse(sessionStorage.getItem("PRODUCTS")))) {
        if (prod_data["progress"] != "comprare" && prod_data["progress"] > 0) {
            $("#productSection").attr("data-selected-prod", prod_id);
            return prod_id;
        }
    }
    $("#productSection").attr("data-selected-prod", "null");
    $("#productSection").attr("data-prod-completed", "null");
    return "null";
}

function loadResourcesProgress(){ //ultima posizione della progressBar
    
    if (sessionStorage.getItem("USER_ultimoAccesso") == -1) {
        console.log("New user, no loading progress needed");
        return
    };
    
    const progressBar = document.getElementsByClassName('mm-progressbar-res');
    var offTime = offlineTime(sessionStorage.getItem("USER_ultimoAccesso"));

    for(let i=0;i<progressBar.length;i++){
        let res_id=progressBar[i].getAttribute("data-id-ris");
        var RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));
        let res_data = RESOURCES[res_id];
        //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']
        
        if(res_data["livello"]>0){
            let offlineProgress = (res_data["progress"] + offTime) / res_data["tempo"];
            //offlineProgress = [a].[bcd...]
            //[a] = (intero) num completamenti risorse (moltiplicare per quantità ottenuta)
            //[bcd...] = (decimale 0 < x < 1) progresso extra non completato (moltiplicare *100 per percentuale progressbar)
            let completed = parseInt(offlineProgress);
            let newProgressPercent = (offlineProgress - completed)*100;
            if(completed>0){
                let amountToReceive = gameLinearProgress(res_data["produzione"], res_data["produzione_incr"], res_data["livello"]-1);
                res_data["magazzino"] += amountToReceive * completed;

                $("#RES_stock_"+res_data["id_ris"]).text("Magazzino: "+res_data["magazzino"]).addClass("text-info");   
                $("#RES_sell_amount_"+res_data["id_ris"]).attr("max", res_data["magazzino"]);
                //animazione
                setTimeout(function () {
                    $("#RES_stock_"+res_data["id_ris"]).removeClass("text-info");
                }, 3000);

                //aggiungo al db
                console.log("sending adding offline resources data to db for "+res_id);
                saveResourceStock(res_data["id_ris"],res_data["magazzino"]);
            }

            let addedTime = Math.trunc((newProgressPercent/100)*res_data["tempo"]);
            progressBar[i].style.setProperty('width', newProgressPercent+"%");
            $('#RES_progress_'+res_data["id_ris"]).attr('data-label', res_data["tempo"] - addedTime);
            $('#RES_progress_'+res_data["id_ris"]).text((res_data["tempo"] - addedTime)+"s");
            $('#RES_progress_'+res_data["id_ris"]).addClass("progress-bar-striped progress-bar-animated bg-success text-end");
            console.log(res_id+": "+completed+" completed + "+newProgressPercent+"% (-"+(res_data["tempo"] - addedTime)+"s)");

            res_data["progress"] = addedTime;
            RESOURCES[res_id] = res_data;
            sessionStorage.setItem("RESOURCES", JSON.stringify(RESOURCES));
        }
    }
}

function loadProductProgress(){//ultima posizione della progressBar
    
    if (sessionStorage.getItem("USER_ultimoAccesso") == -1) {
        console.log("New user, no loading progress");
        return;
    };
    
    const prod_id = findProductProgress();
    if (prod_id == "null") {
        console.log("no product progress found");
        return;
    }
    
    let PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    let prod_data = PRODUCTS[prod_id];
    //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']

    var offTime = offlineTime(sessionStorage.getItem("USER_ultimoAccesso"));
    let offlineProgress = (prod_data["progress"] + offTime) / prod_data["tempo_prod"];
        
    //prodotto completato
    if(offlineProgress>=1){//prodotto completato
        offlineProgress = 1;
        console.log(prod_id+" completed");
        
        $("#productSection").attr("data-prod-completed", "true");
        $("#sellProdButton").addClass("text-info");
        //animazione
        setTimeout(function () {
            $("#sellProdButton").removeClass("text-info");
        }, 3000);

    }

    let newProgressPercent = (offlineProgress)*100;
    let addedTime = Math.trunc((newProgressPercent/100)*prod_data["tempo_prod"]);

    console.log(prod_id+" completion: "+newProgressPercent+"% (-"+(prod_data["tempo_prod"] - addedTime)+"s)");
    
    $('#prodProgressbar')
        .css("width", newProgressPercent+"%")
        .text((prod_data["tempo_prod"] - addedTime)+"s")
        .removeClass("text-center")
        .addClass("progress-bar-striped progress-bar-animated bg-success text-end");
        
    prod_data["progress"] = addedTime;
    PRODUCTS[prod_id] = prod_data;
    sessionStorage.setItem("PRODUCTS", JSON.stringify(PRODUCTS));

}


function addResourceButtonsEventHandler(){

    $("button[name='buy_btn_res']").on("click", function() { //acquista/potenzia risorsa
        upgradeResource($(this).attr("data-id-ris"));
    });
    $("button[name='sell_btn']").on("click", function() { //vendi risorsa con quantità
        sellResource($(this).attr("data-id-ris"), $(this).attr("data-sell-amount"));
    });
    $("input[name='sell_input']").on("input change", function() { //modifica quantità selezionata e testo
        $("button[name='sell_btn'][data-id-ris='"+$(this).attr("data-id-ris")+"']").attr("data-sell-amount", $(this).val()) //quantità
        updateSellButtons();
    })

}

function addProductButtonsEventHandler(){

    $("table[data-name='prod_select']").on("click", function() {
        console.log($(this).attr("id")+" selected");
        $("#productSection").attr("data-selected-prod", $(this).attr("id"));
        updateProdList();
        updateProdSection();
        updateCraftButtonList();
    })
    $("#sellProdButton").on("click", function() {
        console.log("selling "+$('#productSection').attr("data-selected-prod"));
        sellProduct();
    })
    $("#craftProdButton").on("click", function() {
        console.log("crafting "+$('#productSection').attr("data-selected-prod"));
        craftProduct();
    })
    $("button[name='buy_btn_prod']").on("click", function() {
        console.log("purchasing "+$(this).attr("data-id-prod"));
        buyProduct($(this).attr("data-id-prod"));
    })
}

function startResourceProgress(){
    const progressBar = document.getElementsByClassName('mm-progressbar-res');
    setInterval(() => {
        
        for(let i=0;i<progressBar.length;i++){
            let res_id=progressBar[i].getAttribute("data-id-ris");
            
            let RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));
            let res_data = RESOURCES[res_id];
            //res_data = ['id_ris', 'nome_ris', 'costo', 'costo_incr', 'valore', 'produzione', 'produzione_incr', 'tempo', 'magazzino', 'livello', 'progress']

            if(res_data["livello"]>0){
                let currProgress=parseInt(res_data["progress"])+1;

                if(currProgress==res_data["tempo"]){//progressbar completata
                    currProgress=0;
                    //evento aggiungi risorse
                    let amountToReceive=gameLinearProgress(res_data["produzione"], res_data["produzione_incr"], res_data["livello"]-1);
                    res_data["magazzino"]=res_data["magazzino"]+amountToReceive;

                    $("#RES_stock_"+res_data["id_ris"]).text("Magazzino: "+res_data["magazzino"]).addClass("text-success");
                    $("#RES_sell_amount_"+res_data["id_ris"]).attr("max", res_data["magazzino"]);
                    
                    //animazione
                    setTimeout(function () {
                        $("#RES_stock_"+res_data["id_ris"]).removeClass("text-success");
                    }, 500);

                    //aggiorna/inserisce dati nel db
                    console.log("sending adding resources data to db for "+res_id);
                    saveResourceStock(res_data["id_ris"],res_data["magazzino"]);

                    updateCraftButtonList();
                }

                let width = parseFloat((100/res_data["tempo"])*currProgress);
                
                progressBar[i].style.setProperty('width', width+"%");
                $('#RES_progress_'+res_data["id_ris"]).attr('data-label', res_data["tempo"]-currProgress);
                $('#RES_progress_'+res_data["id_ris"]).text(res_data["tempo"]-currProgress+"s ");
                $('#RES_progress_'+res_data["id_ris"]).removeClass("bg-secondary text-center");
                $('#RES_progress_'+res_data["id_ris"]).addClass("progress-bar-striped progress-bar-animated bg-success text-end");

                res_data["progress"]= currProgress;
                RESOURCES[res_id] = res_data;
                sessionStorage.setItem("RESOURCES", JSON.stringify(RESOURCES));
                
            }
        }
    }, 1000);
}

function startProductProgress(){

    const prod_id = $("#productSection").attr("data-selected-prod");
    if (prod_id == "null" || $("#productSection").attr("data-prod-completed") == "true") return;
    
    $("#productSection").attr("data-prod-completed", "false");

    var PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    var prod_data = PRODUCTS[prod_id];
    //prod_data = ['id_prod', 'nome_prod', 'costo_prod', 'valore_prod', 'tempo_prod', 'progress']
    
    var intervalId = setInterval(() => {
        if ($("#productSection").attr("data-prod-completed") == "true") {
            console.log("progressbar stop");
            updateProdSection();
            clearInterval(intervalId);
            return;
        }
        
        let currProgress=parseInt(prod_data["progress"])+1;
        let width = parseFloat((100/prod_data["tempo_prod"])*currProgress);
        
        $('#prodProgressbar')
            .css("width", width+"%")
            .text(prod_data["tempo_prod"]-currProgress+"s ")
            .removeClass("bg-secondary text-center")
            .addClass("progress-bar-striped progress-bar-animated bg-success text-end");

        if(currProgress==prod_data["tempo_prod"]){//progressbar completata
            $("#productSection").attr("data-prod-completed", true);
            $('#prodProgressbar')
                .text("Completato")
                .removeClass("text-end")
                .addClass("text-center");
            console.log(prod_id+" completed");
        }
            
        //aggiorna sessionStorage
        prod_data["progress"]= currProgress;
        PRODUCTS[prod_id] = prod_data;
        sessionStorage.setItem("PRODUCTS", JSON.stringify(PRODUCTS));

    }, 1000);
}

function updateBuyButtons() {
	var user_money = sessionStorage.getItem("USER_patrimonio");

	$("button[name*='buy_btn']").each(function() {//bottoni di acquisto risorse e blueprint
		var btn_cost = $(this).attr("data-buy-cost");

        if (btn_cost == "MAX") {
            $(this).addClass('text-success');
        }
		else if (parseInt(user_money) < parseInt(btn_cost)) $(this).addClass('text-warning');
		else $(this).removeClass('text-warning');

	});
}

function updateSellButtons() {
	var RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));

	$("button[name*='sell_btn']").each(function() {
        var resource = RESOURCES[$(this).attr("data-id-ris")];
        var user_res_stock = resource["magazzino"];
		var btn_sell_amount = parseInt($(this).attr("data-sell-amount"));

		if (user_res_stock < btn_sell_amount || btn_sell_amount <= 0) {
            $(this).prop('disabled', true);
        }
		else {
            $(this).prop('disabled', false);
        }

	});
}

function updateCraftButtonList() {
    const PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    const BLUEPRINTS = JSON.parse(sessionStorage.getItem("BLUEPRINTS"));
    const RESOURCES = JSON.parse(sessionStorage.getItem("RESOURCES"));

    const selection = $('#productSection').attr("data-selected-prod");
    if (selection == 'null') return;

    if (PRODUCTS[selection]["progress"] == "comprare") {
        $("#craftProdButton").addClass("text-warning");
        $("#selectedProdBlueprintIcon").attr("src", "../assets/blueprint_missing.png");
        return
    }

    $("#selectedProdBlueprintIcon").attr("src", "../assets/blueprint.png");

    var craftable = true;
    for (let res_id in BLUEPRINTS[selection]) {//controllo magazzino
        let res_required = BLUEPRINTS[selection][res_id];
        if(res_required > RESOURCES[res_id]["magazzino"]){ //non possiede abbastanza risorse
            craftable = false;
            break;
        }
    }

    if (craftable) {
        $("#craftProdButton").removeClass("text-warning");
        $("#selectedProdResources").removeClass("text-danger");
    } else {
        $("#craftProdButton").addClass("text-warning");
        $("#selectedProdResources").addClass("text-danger");
    }
}

function updateProdList() {

    var PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    var selection = $('#productSection').attr("data-selected-prod");
    if (selection == 'null') return;

    //elementi lista prodotti
    $("table[data-name='prod_select']").each(function() {
        let this_prod_id = $(this).attr("id");
        $(this).removeClass("bg-dark text-light disabled");
        $("#blueprint_btn_"+this_prod_id).removeClass("btn-light").addClass("btn-dark");
        
        if (this_prod_id == selection) {
            $(this).addClass("bg-dark text-light");
            $("#blueprint_btn_"+this_prod_id).removeClass("btn-dark").addClass("btn-light");
        }

        if (PRODUCTS[this_prod_id]["progress"] != "comprare") {
            $("#blueprint_btn_"+this_prod_id)
                .addClass("text-success")
                .text("Blueprint acquistato!");
        }

        if ($('#productSection').attr("data-prod-completed") != "null") {
            $(this).addClass("disabled");
        }

    })


}

function updateProdSection() {

    var PRODUCTS = JSON.parse(sessionStorage.getItem("PRODUCTS"));
    var selection = $('#productSection').attr("data-selected-prod");
    if (selection == 'null') return;

    console.log("showing "+selection+", status: "+PRODUCTS[selection]["progress"]);

    //mostra prodotto nella sezione
    $("#selectedProdImage").attr("src", "../assets/icons/"+selection+".png");
    $("#selectedProdName").text(PRODUCTS[selection]["nome_prod"]);
    $("#selectedProdResources").text($("#reslist_"+selection).text());

    if ($("#productSection").attr("data-prod-completed") == "true") {
        //prodotto completato e pronto alla vendita
        $("#selectedProdProgress").prop("hidden", true);
        $("#craftProdButton").prop("hidden", true);
        $("#sellProdButton").prop("hidden", false).text("Vendi "+PRODUCTS[selection]["valore_prod"]+" $");
    } else if ($("#productSection").attr("data-prod-completed") == "false") {
        //prodotto incompleto e in costruzione
        $("#selectedProdProgress").prop("hidden", false);
        $("#craftProdButton").prop("hidden", true);
        $("#sellProdButton").prop("hidden", true);
    } else {
        //nessun prodotto in coda
        $("#selectedProdProgress").prop("hidden", true);
        $("#craftProdButton").prop("hidden", false).text("Avvia produzione: "+PRODUCTS[selection]["tempo_prod"]+"s");
        $("#sellProdButton").prop("hidden", true);
    }

}

// ========================================

//messaggi in alto a destra del gioco
function gameLog(message) {
    $('#gameLog').text(message);
}