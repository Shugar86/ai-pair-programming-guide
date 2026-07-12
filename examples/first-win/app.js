const form = document.querySelector("#note-form");
const noteInput = document.querySelector("#next-step");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const note = noteInput.value.trim();
  const isRussian = document.documentElement.lang === "ru";

  if (!note) {
    result.textContent = isRussian
      ? "Сначала введи следующий шаг."
      : "Enter a next step first.";
    result.dataset.state = "error";
    return;
  }

  result.textContent = isRussian ? `Сохранено: ${note}` : `Saved: ${note}`;
  result.dataset.state = "saved";
});
