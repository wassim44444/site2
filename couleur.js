var boutons = document.querySelectorAll("input[name='couleur']");

for (var i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", function () {
        document.body.style.backgroundColor = this.value;
    });
}
