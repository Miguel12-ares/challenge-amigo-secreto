//variables glogales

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

function sortearAmigo(){
    // Si no hay amigos para sortear muestra una alerta y se sale de la funcion
    if(amigos.length < 1){
        alert("No hay amigos para hacer el sorteo");
        return;
    }//Si hay amigos en el array ya lo puede mostrar
    else{
        //Genero un numero aleatorio entre 0 y la cantidad de amigos que hay en el array
        let indice = Math.floor(Math.random() * amigos.length);

        //Muestra el amigo sorteado en la lista de resultados 
        document.getElementById("resultado").innerHTML += `<li>${amigos[indice]}</li>`;
        
        //Muestra el amigo sorteado en ul alert 
        alert(`El amigo sorteado  es: ${amigos[indice]}`);
    }
}

// Funcion para reiniciar el sorteo y el mismo programa limpiando el array y las listas
function reiniciarSorteo(){
    amigos = new Array();
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("amigo").value = "";
}