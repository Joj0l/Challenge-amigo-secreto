// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let arregloAmigos = [];





function sortearAmigo(){
        const resultado = document.getElementById("resultado");
        resultado.innerHTML = "";
        const indiceAleatorio = generarNumeroAleatorio();
        const amigoSecreto = arregloAmigos[indiceAleatorio];
        mostrarResultado(amigoSecreto);
}

function mostrarResultado(amigoSecreto){
    const pRes = document.createElement("pRes");
    if (arregloAmigos.length == 0){
        pRes.textContent = "Introduce un nombre:";
        resultado.appendChild(pRes);
        return;
    }else
    
  pRes.textContent = `El amigo secreto es: ${amigoSecreto}`;
  resultado.appendChild(pRes);

}

function generarNumeroAleatorio(){
    let numeroAleatorio = Math.floor(Math.random() * arregloAmigos.length);
    return numeroAleatorio;
}

function actualizarLista(){
    const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

    arregloAmigos.forEach((amigo, index) => {
    const list = document.createElement("list");
    list.textContent = amigo;
    
    const borrarBoton = document.createElement("button");
    borrarBoton.textContent = "×";
    borrarBoton.classList.add("delete-btn");
    borrarBoton.onclick = () => eliminarAmigo(index);
    
    list.appendChild(borrarBoton);
    lista.appendChild(list);
  });
}

function eliminarAmigo(index) {
    arregloAmigos.splice(index, 1);
    actualizarLista();
}

function agregarAmigo(){
    let nombreIntroducido = document.getElementById("amigo").value.trim();
    console.log(nombreIntroducido);
    if (nombreIntroducido == ""){
        alert("Por favor, Introduce un nombre válido");
        return;
    } else {
        if (arregloAmigos.includes(nombreIntroducido)){
            alert("Ese nombre ya ha sido introducido");
        } else{
                arregloAmigos.push(nombreIntroducido);
                console.log(arregloAmigos);
                actualizarLista();
                document.querySelector("#amigo").value = "";
        }
    }

}




