// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = new Array();

function agregarAmigo(){

    let amigo = document.getElementById("amigo").value;
    if(amigo === ""){
        alert("El nombre del amigo no puede estar vacio");
        return; // Detener la ejecucion de la funcion si el nombre esta vacio
    }else{
        amigos.push(amigo);
        console.log(amigos);
    }
    document.getElementById("amigo").value = ""; // limpiar el campo de entrada del amigo
    document.getElementById("listaAmigos").innerHTML = "";
    for(let i = 0; i < amigos.length;i++){
        document.getElementById("listaAmigos").innerHTML += `<li>${amigos[i]}</li>`;
        
    }
}