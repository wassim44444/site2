var boutons = document.querySelectorAll("input[name='couleur']");

for (var i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", function () {
        document.body.style.backgroundColor = this.value;
    });
}

var tableau = document.getElementById("tableFiche");
var champNom = document.getElementById("nomInfo");
var champValeur = document.getElementById("valeurInfo");
var bouton = document.getElementById("boutonAjouter");
var message = document.getElementById("messageAjout");

function ajouterLigne() {
    var nom = champNom.value.trim();
    var valeur = champValeur.value.trim();

   
    if (nom === "" || valeur === "") {
        message.textContent = "Remplis les deux champs.";
        return;
    }

    var ligne = tableau.insertRow();
    var cellule1 = ligne.insertCell(0);
    var cellule2 = ligne.insertCell(1);

    cellule1.textContent = nom;
    cellule2.textContent = valeur;
    cellule1.className = "fw-bold text-brand";

 
    champNom.value = "";
    champValeur.value = "";
    message.textContent = "";
    champNom.focus();
}

bouton.addEventListener("click", ajouterLigne);
champValeur.addEventListener("keydown",e =>{
    if (e.key === "Enter") {
        ajouterLigne();
    }
});
