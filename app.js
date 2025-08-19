// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//La lista de amigos
let amigos = [];

let amigoInput = document.getElementById('amigo');
let listaAmigos = document.getElementById('listaAmigos');
let botonSortear = document.querySelector('.button-draw');
let resultadoElemento = document.getElementById('resultado');

botonSortear.disabled = true;

function agregarAmigo(){
    // Capturar los valores de entrada
    let nombreAmigo = amigoInput.value.trim();
    //Validación
    if(nombreAmigo === ''){
        alert('Por favor, inserte un nombre.');
        return;
    }
    //Añadir amigos a la lista
    amigos.push(nombreAmigo);
    //Limpiar el input
    amigoInput.value = '';
    //Habilitar el botón si hay 1 amigo
    if(amigos.length > 0){
        botonSortear.disabled = false;
    }
    mostrarAmigos();
}

function mostrarAmigos(){
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        let nuevoAmigo = document.createElement('li');
        nuevoAmigo.textContent = amigo;
        listaAmigos.appendChild(nuevoAmigo);
    });
}

function sortearAmigo(){
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    resultadoElemento.innerHTML = `¡El amigo sorteado es: ${amigoSorteado}!`;

    amigos = [];
    listaAmigos.innerHTML = '';
    botonSortear.disabled = true;

}