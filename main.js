const boton = document.querySelector("#btnProbar");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
let clics = 0;

boton.addEventListener("click", () => {
  clics = clics + 1;
  mensaje.textContent = "JavaScript funciona correctamente.";
  contador.textContent = clics;
});
