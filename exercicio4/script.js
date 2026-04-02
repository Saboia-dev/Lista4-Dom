let lista = document.getElementById("lista");

document.getElementById("btnPrimeiro").addEventListener("click", function(){

let itens = lista.getElementsByTagName("li");

document.getElementById("resultado").value = itens[0].textContent;

});

document.getElementById("btnUltimo").addEventListener("click", function(){

let itens = lista.getElementsByTagName("li");

document.getElementById("resultado").value = itens[itens.length-1].textContent;

});