const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

document.getElementById("btnTecnologias").addEventListener("click", function() {

    const resultado = tecnologias.join(", ");

    document.getElementById("campoTecnologias").value = resultado;

});
