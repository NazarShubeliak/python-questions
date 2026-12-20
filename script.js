const STORAGE_KEY = "python-questions-used";
const grid = document.getElementById("grid");
const overlay = document.getElementById("overlay");
const modalNum = document.getElementById("modal-num");
const modalText = document.getElementById("modal-text");
const closeBtn = document.getElementById("close");
const doneMsg = document.getElementById("done");

// Відкриті карточки запам'ятовуються в браузері, тож оновлення сторінки їх не повертає.
let used = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let openCard = null;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...used]));
}

function checkDone() {
  doneMsg.hidden = used.size < QUESTIONS.length;
}

function render() {
  grid.innerHTML = "";
  QUESTIONS.forEach((_, i) => {
    const n = i + 1;
    const card = document.createElement("button");
    card.className = "card" + (used.has(n) ? " used" : "");
    card.textContent = n;
    card.addEventListener("click", () => openQuestion(n, card));
    grid.appendChild(card);
  });
  checkDone();
}

function openQuestion(n, card) {
  if (used.has(n)) return;
  used.add(n);            // позначаємо одразу, щоб не можна було відкрити ще раз
  save();
  openCard = card;
  modalNum.textContent = "Питання №" + n;
  modalText.textContent = QUESTIONS[n - 1];
  overlay.hidden = false;
  closeBtn.focus();
}

function closeQuestion() {
  overlay.hidden = true;
  if (openCard) openCard.classList.add("used");
  openCard = null;
  checkDone();
}

closeBtn.addEventListener("click", closeQuestion);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeQuestion(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !overlay.hidden) closeQuestion();
  // Прихована кнопка для вчителя: Shift + R повертає всі карточки.
  if (e.key === "R" && e.shiftKey && overlay.hidden) {
    if (confirm("Повернути всі карточки?")) {
      used.clear();
      save();
      render();
    }
  }
});

render();
