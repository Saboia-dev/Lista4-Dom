document.getElementById("btnAdicionar").addEventListener("click", function(){

let valor = document.getElementById("disciplina").value;

let li = document.createElement("li");

li.textContent = valor;

document.getElementById("lista").appendChild(li);

document.getElementById("disciplina").value = "";

});