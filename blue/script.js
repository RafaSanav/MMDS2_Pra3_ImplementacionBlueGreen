

var nombreInput = document.getElementById("nombre");
var apellidosInput = document.getElementById("apellidos");
var usernameInput = document.getElementById("username");
var passwordInput = document.getElementById("pswd");
var radioCientifico = document.getElementById("cientifico");
var radioIngeniero = document.getElementById("ingeniero");
var radioPiloto = document.getElementById("piloto");
var lista = document.getElementById("listaUsuarios")
const formulario = document.getElementById("formulario");
console.log("inicio");

formulario.addEventListener('submit', function(event){
    event.preventDefault();
    console.log("enviado");
    let errorText = document.getElementById("errorText");
    if (nombreInput.value.trim() == "" || apellidosInput.value.trim() == "" || 
    usernameInput.value.trim() == "" || passwordInput.value.trim() == "" ||
    (!radioCientifico.checked && !radioIngeniero.checked && !radioPiloto.checked)){
        errorText.style.display = "block";
        console.log("No estan lleno");
    }else{
        errorText.style.display = "none";
        postUsuario();
    }
});

