// Vamos a construir la interactividad paso a paso durante la clase.
console.log("un mensaje");

console.log("segundo mensaje");
//Asi busco un boton
const botonMostrarSaludo = document.querySelector("#boton-saludo");

const mensajeBienvenida = document.querySelector("#mensaje");

const botonTema = document.querySelector("#boton-tema");

const miNombre = "Milagros";

console.log(botonMostrarSaludo);

botonMostrarSaludo.addEventListener("click", function(){
    console.log("Hiciste click");
    mensajeBienvenida.textContent = "Hola " + miNombre;
});

botonTema.addEventListener("click", function(){
    console.log(document.body.classList.toggle("tema-oscuro"));
});

