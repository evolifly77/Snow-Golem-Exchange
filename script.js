
let cryptoReserve = 1000;
let euroReserve = 1000;
let euros = 100;
let tokens = 0;

const initialK = cryptoReserve * euroReserve;

function getPrice() {
    return euroReserve / cryptoReserve;
}

function buy() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0 || amount > euros) {
        message("Montant invalide ou argent insuffisant !");
        return;
    }

    let newEuroReserve = euroReserve + amount;
    let newCryptoReserve = initialK / newEuroReserve;
    let boughtTokens = cryptoReserve - newCryptoReserve;

    euros -= amount;
    tokens += boughtTokens;

    euroReserve = newEuroReserve;
    cryptoReserve = newCryptoReserve;

    update();
    message("Achat réussi : " + boughtTokens.toFixed(4) + " SG");
}

function sell() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0) {
        message("Montant invalide !");
        return;
    }

    let tokensToSell = Math.min(tokens, amount / getPrice());

    if (tokensToSell <= 0) {
        message("Tu n'as aucun SG à vendre !");
        return;
    }

    let newCryptoReserve = cryptoReserve + tokensToSell;
    let newEuroReserve = initialK / newCryptoReserve;

    let receivedEuros = euroReserve - newEuroReserve;

    tokens -= tokensToSell;
    euros += receivedEuros;

    cryptoReserve = newCryptoReserve;
    euroReserve = newEuroReserve;

    update();
    message("Vente réussie : " + receivedEuros.toFixed(2) + " €");
}

function sellAll() {
    if (tokens <= 0) {
        message("Tu n'as aucun SG à vendre !");
        return;
    }

    let newCryptoReserve = cryptoReserve + tokens;
    let newEuroReserve = initialK / newCryptoReserve;

    let receivedEuros = euroReserve - newEuroReserve;

    euros += receivedEuros;
    cryptoReserve = newCryptoReserve;
    euroReserve = newEuroReserve;
    tokens = 0;

    update();

    message("Tout vendu ! Tu as récupéré " + receivedEuros.toFixed(2) + " €");
}

function update() {
    document.getElementById("price").textContent =
        getPrice().toFixed(4) + " €";

    document.getElementById("cryptoReserve").textContent =
        cryptoReserve.toFixed(4);

    document.getElementById("euroReserve").textContent =
        euroReserve.toFixed(2);

    document.getElementById("euros").textContent =
        euros.toFixed(2);

    document.getElementById("tokens").textContent =
        tokens.toFixed(4);

    document.getElementById("total").textContent =
        (euros + tokens * getPrice()).toFixed(2);
}

function message(text) {
    document.getElementById("message").textContent = text;
}

update();
