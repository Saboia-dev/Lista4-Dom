document.getElementById("btnAdicionar").addEventListener("click", function(){

let valor = document.getElementById("novaTec").value;

let novoItem = document.createElement("li");

novoItem.textContent = valor;

document.getElementById("lista").appendChild(novoItem);

});