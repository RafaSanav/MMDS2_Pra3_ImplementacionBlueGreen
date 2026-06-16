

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

async function obtenerUsuarios(){
    const respuesta = await fetch("/api/usuarios");
    const users = await respuesta.json();
    console.log(users)

    lista.innerHTML = "";

    users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.username} - ${user.role}`;
    lista.appendChild(li);
  });

}

async function postUsuario(){
    let rol = "";
    if (radioCientifico.checked){
        rol = radioCientifico.value;
    } else if(radioIngeniero.checked){
        rol = radioIngeniero.value;
    }else{
        rol = radioPiloto.value
    }
    const nuevoUsuario = {
        nombre : nombreInput.value,
        apellido : apellidosInput.value,
        usuario : usernameInput.value,
        contra : passwordInput.value,
        rol : rol
    };

    await fetch("/api/usuarios", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoUsuario)
    });

    formulario.reset();
    obtenerUsuarios();

}
obtenerUsuarios();