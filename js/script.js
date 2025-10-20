const btnEscuro = document.getElementById("modo-escuro");
const btnClaro = document.getElementById("modo-claro");

// Botão de modo escuro
btnEscuro.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
});

// Botão de modo claro
btnClaro.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
});
