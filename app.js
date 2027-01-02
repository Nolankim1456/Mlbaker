// Этап 1: каркас мини-приложения.
const tg = window.Telegram ? window.Telegram.WebApp : null;

const codeEl = document.getElementById("code");
const outputEl = document.getElementById("output");
const statusEl = document.getElementById("status");

// Вывод строки в окно вывода. kind: "" | "info" | "error"
function show(text, kind = "") {
  const line = document.createElement("span");
  if (kind) line.className = kind;
  line.textContent = text + "\n";
  outputEl.appendChild(line);
}

// В Telegram на iPad нет консоли, поэтому ошибки страницы показываем сами.
window.addEventListener("error", (e) => show("Ошибка страницы: " + e.message, "error"));

// Знакомимся с Telegram
if (tg && tg.initData !== undefined) {
  tg.ready();
  tg.expand(); // открыть на весь экран
  const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
  const name = user ? user.first_name : "друг";
  show(`Здравствуйте, ${name}! Telegram ${tg.version}, платформа ${tg.platform}, тема ${tg.colorScheme}.`, "info");
  if (!tg.initData) show("Страница открыта не из бота, данных пользователя нет.", "info");
} else {
  show("Страница открыта вне Telegram.", "info");
}

// Автосохранение кода на устройстве
const saved = localStorage.getItem("code");
if (saved !== null) codeEl.value = saved;
codeEl.addEventListener("input", () => localStorage.setItem("code", codeEl.value));

// Клавиша Tab на клавиатуре вставляет 4 пробела, а не уходит на кнопку
codeEl.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    codeEl.setRangeText("    ", codeEl.selectionStart, codeEl.selectionEnd, "end");
    localStorage.setItem("code", codeEl.value);
  }
});

// Кнопки. Настоящий запуск Python появится на этапе 2.
document.getElementById("run").addEventListener("click", () => {
  const lines = codeEl.value.split("\n").length;
  show(`Код получен: ${lines} строк. Запуск Python добавим на этапе 2.`, "info");
  if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
});

document.getElementById("clear").addEventListener("click", () => {
  outputEl.textContent = "";
});

statusEl.textContent = "Этап 1 · готово";
