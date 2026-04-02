document.getElementById("btnQuantidade").addEventListener("click", function(){

let lista = document.getElementById("lista");
let quantidade = lista.getElementsByTagName("li").length;

document.getElementById("resultado").value = quantidade;

});