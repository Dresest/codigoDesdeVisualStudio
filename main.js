let listaDeGatos = document.getElementById("listaDeGatos");

function AgregarGatito() {
let valorImput = document.getElementById("lectorDeGatitos").value;   

let nuevoLi = document.createElement("li");
nuevoLi.innerText = valorImput;

listaDeGatos.appendChild(nuevoLi);
}

function Actualizar(){
let input = document.getElementById("tarea");
console.log(input);
let valor = input.value;
console.log(valor);
}