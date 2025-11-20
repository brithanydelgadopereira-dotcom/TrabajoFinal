// ---------- MOSTRAR COLOR -------------
function mostrarColor() {
    let color = document.getElementById("SeleccionarColor").value;
    let cuadro = document.getElementById("cuadro1");

    // Convertimos el color a código real
    if(color === "rojo") cuadro.style.background = "red";
    if(color === "amarillo") cuadro.style.background = "yellow";
    if(color === "azul") cuadro.style.background = "blue";
}

// ---------- MOSTRAR IMAGEN -------------
    function mostrarImagen() {
        let opcion = document.getElementById("SeleccionarImagen").value;
        let cuadro = document.getElementById("cuadro2");

        let imagen = "";

        // Aquí puedes cambiar las imágenes por las que tengas en tu carpeta
        if(opcion === "carro") imagen = "autoclasico.png";
        if(opcion === "moto") imagen = "moto.png";
        if(opcion === "bicicleta") imagen = "bicicleta.png";

        // Insertar la imagen dentro del div
        cuadro.innerHTML = `<img src="${imagen}" style="width:100%; height:100%;">`;
    }