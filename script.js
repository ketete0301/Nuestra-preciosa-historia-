const button = document.getElementById("revealBtn");
const secret = document.getElementById("secret");
button.addEventListener("click", () => {
  secret.classList.toggle("show");
  button.textContent = secret.classList.contains("show")
    ? "Cerrar mi mensajito ❤️"
    : "Pulsa aquí, mi rata 💌";
});