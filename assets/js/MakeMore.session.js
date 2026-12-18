const DEFAULT_RESOURCES = {
    res_1: { id_ris: 1, nome_ris: "Chiodi", costo: 100, costo_incr: 120, valore: 5, produzione: 5, produzione_incr: 2, tempo: 40, magazzino: 0, livello: 0, progress: 0 },
    res_2: { id_ris: 2, nome_ris: "Assi di Legno", costo: 2220, costo_incr: 120, valore: 7, produzione: 2, produzione_incr: 2, tempo: 50, magazzino: 0, livello: 0, progress: 0 },
    res_3: { id_ris: 3, nome_ris: "Assi di Ferro", costo: 2260, costo_incr: 135, valore: 10, produzione: 2, produzione_incr: 2, tempo: 70, magazzino: 0, livello: 0, progress: 0 },
    res_4: { id_ris: 4, nome_ris: "Colla", costo: 2340, costo_incr: 130, valore: 12, produzione: 1, produzione_incr: 1, tempo: 90, magazzino: 0, livello: 0, progress: 0 },
    res_5: { id_ris: 5, nome_ris: "Bulloni", costo: 2240, costo_incr: 120, valore: 5, produzione: 5, produzione_incr: 2, tempo: 40, magazzino: 0, livello: 0, progress: 0 },
    res_6: { id_ris: 6, nome_ris: "Vetro", costo: 2600, costo_incr: 135, valore: 12, produzione: 1, produzione_incr: 1, tempo: 60, magazzino: 0, livello: 0, progress: 0 },
    res_7: { id_ris: 7, nome_ris: "Mattoni", costo: 3000, costo_incr: 130, valore: 5, produzione: 3, produzione_incr: 2, tempo: 40, magazzino: 0, livello: 0, progress: 0 },
    res_9: { id_ris: 9, nome_ris: "Cuoio", costo: 3200, costo_incr: 130, valore: 10, produzione: 2, produzione_incr: 2, tempo: 100, magazzino: 0, livello: 0, progress: 0 },
    res_10: { id_ris: 10, nome_ris: "Colore", costo: 2900, costo_incr: 125, valore: 7, produzione: 1, produzione_incr: 1, tempo: 80, magazzino: 0, livello: 0, progress: 0 },
    res_11: { id_ris: 11, nome_ris: "Assi di Acciaio", costo: 2300, costo_incr: 150, valore: 15, produzione: 2, produzione_incr: 1, tempo: 140, magazzino: 0, livello: 0, progress: 0 },
    res_12: { id_ris: 12, nome_ris: "Plastica", costo: 2400, costo_incr: 130, valore: 10, produzione: 3, produzione_incr: 1, tempo: 180, magazzino: 0, livello: 0, progress: 0 },
    res_13: { id_ris: 13, nome_ris: "Carta", costo: 2700, costo_incr: 135, valore: 7, produzione: 5, produzione_incr: 2, tempo: 100, magazzino: 0, livello: 0, progress: 0 }
};

const DEFAULT_PRODUCTS = {
    prod_1: { id_prod: 1, nome_prod: "Casa", costo_prod: 50000, valore_prod: 28000, tempo_prod: 3600, progress: "comprare" },
    prod_2: { id_prod: 2, nome_prod: "Tavolo", costo_prod: 15000, valore_prod: 900, tempo_prod: 1400, progress: "comprare" },
    prod_3: { id_prod: 3, nome_prod: "Finestre", costo_prod: 11000, valore_prod: 450, tempo_prod: 800, progress: "comprare" },
    prod_4: { id_prod: 4, nome_prod: "Specchi", costo_prod: 5000, valore_prod: 90, tempo_prod: 700, progress: "comprare" },
    prod_6: { id_prod: 6, nome_prod: "Quadri", costo_prod: 7000, valore_prod: 500, tempo_prod: 1100, progress: "comprare" },
    prod_7: { id_prod: 7, nome_prod: "Divani", costo_prod: 35000, valore_prod: 3700, tempo_prod: 2300, progress: "comprare" },
    prod_8: { id_prod: 8, nome_prod: "Bottiglie di Plastica", costo_prod: 5000, valore_prod: 700, tempo_prod: 180, progress: "comprare" },
    prod_9: { id_prod: 9, nome_prod: "Bottiglie di Vetro", costo_prod: 6000, valore_prod: 900, tempo_prod: 540, progress: "comprare" },
    prod_10: { id_prod: 10, nome_prod: "Lampadine", costo_prod: 10000, valore_prod: 180, tempo_prod: 600, progress: "comprare" },
    prod_11: { id_prod: 11, nome_prod: "Vestito", costo_prod: 5000, valore_prod: 500, tempo_prod: 750, progress: "comprare" },
    prod_13: { id_prod: 13, nome_prod: "Borsa", costo_prod: 15000, valore_prod: 390, tempo_prod: 600, progress: "comprare" },
    prod_14: { id_prod: 14, nome_prod: "Libro", costo_prod: 10000, valore_prod: 600, tempo_prod: 500, progress: "comprare" }
};

const DEFAULT_BLUEPRINTS = {
    prod_1: { res_1: 1500, res_2: 150, res_5: 1500, res_7: 1000, res_10: 40, res_11: 80 },
    prod_2: { res_1: 50, res_2: 50, res_3: 10, res_4: 3, res_5: 25 },
    prod_3: { res_1: 25, res_3: 3, res_4: 5, res_5: 10, res_6: 10 },
    prod_4: { res_2: 4, res_6: 5 },
    prod_6: { res_6: 5, res_10: 20, res_13: 20 },
    prod_7: { res_1: 200, res_2: 40, res_3: 20, res_4: 5, res_5: 200, res_9: 70 },
    prod_8: { res_12: 60 },
    prod_9: { res_6: 50 },
    prod_10: { res_1: 10, res_5: 10, res_6: 5 },
    prod_11: { res_9: 30, res_10: 20 },
    prod_13: { res_4: 5, res_9: 20, res_10: 10 },
    prod_14: { res_4: 5, res_9: 10, res_13: 50 }
};

const GAME_STORAGE_PREFIX = "MakeMore.game.";
const playerStorage = {
    getItem(key) {
        return localStorage.getItem(GAME_STORAGE_PREFIX + key);
    },
    setItem(key, value) {
        localStorage.setItem(GAME_STORAGE_PREFIX + key, value);
    },
    clear() {
        for (let index = localStorage.length - 1; index >= 0; index--) {
            const key = localStorage.key(index);
            if (key && key.startsWith(GAME_STORAGE_PREFIX)) localStorage.removeItem(key);
        }
    }
};

function hasGame() {
    return playerStorage.getItem("USER_username") !== null
        && playerStorage.getItem("RESOURCES") !== null
        && playerStorage.getItem("PRODUCTS") !== null
        && playerStorage.getItem("BLUEPRINTS") !== null;
}

function migrateLegacyGame() {
    const activeUsername = localStorage.getItem("MakeMore.activePlayer");
    const legacyPlayerKeys = [];
    for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (key && key.startsWith("MakeMore.player.")) legacyPlayerKeys.push(key);
    }

    if (!hasGame() && legacyPlayerKeys.length) {
        const legacyPlayers = [...new Set(legacyPlayerKeys.map(key => {
            const usernameKey = key.slice("MakeMore.player.".length);
            return usernameKey.slice(0, usernameKey.lastIndexOf("."));
        }))];
        const selectedPlayer = activeUsername && legacyPlayers.includes(encodeURIComponent(activeUsername))
            ? encodeURIComponent(activeUsername)
            : legacyPlayers[0];
        const legacyPrefix = "MakeMore.player." + selectedPlayer + ".";

        for (const key of ["USER_userid", "USER_username", "USER_patrimonio", "USER_ultimoAccesso", "RESOURCES", "PRODUCTS", "BLUEPRINTS"]) {
            const value = localStorage.getItem(legacyPrefix + key);
            if (value !== null) playerStorage.setItem(key, value);
        }
    }

    for (const key of legacyPlayerKeys) localStorage.removeItem(key);
    localStorage.removeItem("MakeMore.activePlayer");
}

function startGame() {
    if (hasGame()) {
        renderLogin();
        return;
    }

    const username = $("#user").val().trim();
    if (!username) {
        showLoginMessage("Inserire un nome per la partita.", "danger");
        return;
    }

    playerStorage.setItem("USER_userid", username);
    playerStorage.setItem("USER_username", username);
    playerStorage.setItem("USER_patrimonio", 100);
    playerStorage.setItem("USER_ultimoAccesso", -1);
    playerStorage.setItem("RESOURCES", JSON.stringify(DEFAULT_RESOURCES));
    playerStorage.setItem("PRODUCTS", JSON.stringify(DEFAULT_PRODUCTS));
    playerStorage.setItem("BLUEPRINTS", JSON.stringify(DEFAULT_BLUEPRINTS));
    continueGame();
}

function continueGame() {
    if (!hasGame()) return;
    location.replace("fabbrica/");
}

function resetGame() {
    if (!hasGame() || !confirm("Eliminare definitivamente la partita salvata?")) return;
    playerStorage.clear();
    renderLogin();
}

function showLoginMessage(message, type) {
    $("#print").text(message).removeClass("text-danger text-success").addClass("text-" + type);
}

function renderLogin() {
    const gameExists = hasGame();
    $("#newGame").prop("hidden", gameExists);
    $("#savedGame").prop("hidden", !gameExists);
    $("#savedGameName").text(playerStorage.getItem("USER_username") || "");
    $("#print").text("").removeClass("text-danger text-success");
}

function logoff() {
    saveGame();
    location.replace("../");
}

function downloadResources() {
    return playerStorage.getItem("RESOURCES") !== null;
}

function downloadProducts() {
    return playerStorage.getItem("PRODUCTS") !== null;
}

function downloadBlueprints() {
    return playerStorage.getItem("BLUEPRINTS") !== null;
}

function saveGame() {
    playerStorage.setItem("USER_ultimoAccesso", new Date().toISOString());
}

function offlineTime(lastOnline) {
    if (lastOnline == -1) return -1;
    return Math.max(0, Math.round((new Date() - new Date(lastOnline)) / 1000));
}

migrateLegacyGame();
