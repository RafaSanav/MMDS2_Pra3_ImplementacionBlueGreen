var inputUsername = document.getElementById("username");
var inputPassword = document.getElementById("password");
const formulario =  document.getElementById("formulario");

formulario.addEventListener('submit', submitFunction);

function submitFunction(event){
    console.log("Entro 1");
    event.preventDefault();
    let errorText = document.getElementById("errorText");
    let errorTextH1 = document.getElementById("errorTextH1");
    if (inputUsername.value.trim() == "" || inputPassword.value.trim() == ""){
        errorTextH1.innerHTML = "ERROR, LLENA TODOS LOS CAMPOS";
        errorText.style.display = "block";
        console.log("Entro2");
    }
}