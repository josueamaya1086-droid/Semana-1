
// Elementos HTML
const boton = document.getElementById("boton");

const imagen = document.getElementById(
    "contenedor-imagen"
);

const lluvia = document.getElementById(
    "lluvia-corazones"
);


// Mostrar imagen al presionar el botón
boton.addEventListener("click", () => {

    imagen.classList.add("visible");

    boton.textContent = "I love you! ❤️";

    boton.setAttribute("aria-expanded", "true");

});


// Crear lluvia de corazones
function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.classList.add("corazon");

    corazon.innerHTML = "♥";

    // Posición horizontal aleatoria
    corazon.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio
    corazon.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    // Duración aleatoria
    const duracion = Math.random() * 3 + 3;

    corazon.style.animationDuration = duracion + "s";

    // Agregar corazón al fondo
    lluvia.appendChild(corazon);

    // Eliminarlo cuando termina la animación
    setTimeout(() => {
        corazon.remove();
    }, duracion * 1000);

}


// Crear corazones continuamente
setInterval(crearCorazon, 350);
