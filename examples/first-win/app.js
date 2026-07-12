const form = document.querySelector("#greeting-form");
const nameInput = document.querySelector("#name");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const isRussian = document.documentElement.lang === "ru";

  if (name) {
    result.textContent = isRussian
      ? `Рад знакомству, ${name}!`
      : `Nice to meet you, ${name}!`;
    return;
  }

  result.textContent = isRussian
    ? "Можно и без имени. Всё равно привет!"
    : "No name needed. Hello anyway!";
});
