const girlName = "Lasya";
const boyName = "Pranav";

const questions = [
  {
    text: "1. when did we first meet?",
    options: ["feb 7", "1 january", "24 april", "23 september"],
    correctIndex: 0,
    wrongModal: { head: "oops…", body: "that doesn’t look right, my love. the correct answer is feb 7 ❤️" }
  },
  {
    text: "2. what was the first gift i gave you?",
    options: ["plate", "clothes", "teddy", "watch"],
    correctIndex: 0,
    wrongModal: { head: "oops…", body: "close 😄 the correct answer is plate 🍽️" }
  },
  {
    text: "3. where do you want to travel next?",
    options: ["australia", "japan", "italy", "usa"],
    correctIndex: 1,
    afterCorrectModal: {
      head: `✈️ noted, ${girlName} ❤️`,
      body: "i’m saving this in my heart’s travel list.",
      buttons: [{ label: "okay 💞", action: "close" }]
    }
  },
  {
    text: "4. will you be my valentine?",
    options: ["yes", "no", "always ❤️"],
    correctIndex: 0,
    valentineSpecial: true
  }
];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const qText = document.getElementById("qText");
const opts = document.getElementById("opts");
const counter = document.getElementById("counter");
const barFill = document.getElementById("barFill");

const modal = document.getElementById("modal");
const modalHead = document.getElementById("modalHead");
const modalBody = document.getElementById("modalBody");
const modalBtns = document.getElementById("modalBtns");

const meterFill = document.getElementById("meterFill");
const resultLines = document.getElementById("resultLines");
const finalCard = document.getElementById("finalCard");

let idx = 0;
let selected = null;
let score = 0;

function show(screen){
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function setProgress(){
  const total = questions.length;
  counter.innerText = `question ${Math.min(idx+1,total)} of ${total}`;
  const pct = Math.round((idx / total) * 100);
  barFill.style.width = pct + "%";
}

function render(){
  setProgress();
  nextBtn.disabled = true;
  selected = null;
  opts.innerHTML = "";

  const q = questions[idx];
  qText.innerText = q.text.toUpperCase();

  q.options.forEach((t, i) => {
    const row = document.createElement("div");
    row.className = "opt";
    row.innerHTML = `<div class="dot"></div><div class="optText">${t}</div>`;
    row.onclick = () => {
      document.querySelectorAll(".opt").forEach(el => el.classList.remove("selected"));
      row.classList.add("selected");
      selected = i;
      nextBtn.disabled = false;
    };
    opts.appendChild(row);
  });
}

function openModal({head, body, buttons}){
  modalHead.innerText = head || "";
  modalBody.innerText = body || "";
  modalBtns.innerHTML = "";

  const btns = buttons && buttons.length ? buttons : [{ label: "okay 💞", action: "close" }];
  btns.forEach(b => {
    const btn = document.createElement("button");
    btn.className = "btn big";
    btn.innerText = b.label;
    btn.onclick = () => {
      if (b.action === "close") closeModal();
      if (b.action === "forceYes") { closeModal(); forceSelectYes(); }
      if (b.action === "continue") { closeModal(); proceedAfterCorrect(); }
    };
    modalBtns.appendChild(btn);
  });

  modal.classList.remove("hidden");
}

function closeModal(){
  modal.classList.add("hidden");
}

function proceedAfterCorrect(){
  idx += 1;
  if (idx >= questions.length) showResults();
  else render();
}

function forceSelectYes(){
  // for valentine question, set selection to "yes" and proceed
  selected = 0;
  score += 1;
  proceedAfterCorrect();
}

startBtn.onclick = () => {
  idx = 0; score = 0; selected = null;
  show(quizScreen);
  render();
};

nextBtn.onclick = () => {
  const q = questions[idx];

  if (selected === null) return;

  // special: valentine question
  if (q.valentineSpecial){
    if (selected === 0){
      score += 1;
      openModal({
        head: "💌 you said YES…",
        body: "my heart just did a happy dance.\nyou’re officially my valentine ❤️",
        buttons: [{ label: "continue 💞", action: "continue" }]
      });
      return;
    }

    openModal({
      head: "❌ oops…",
      body: "that doesn’t look right, my love.\nthe correct answer is always YES ❤️",
      buttons: [
        { label: "yes ❤️", action: "forceYes" },
        { label: "i’ll fix it", action: "close" }
      ]
    });
    return;
  }

  // normal correctness
  if (selected === q.correctIndex){
    score += 1;

    if (q.afterCorrectModal){
      openModal(q.afterCorrectModal);
      // after closing modal, continue manually
      const oldClose = closeModal;
      closeModal = () => {
        modal.classList.add("hidden");
        closeModal = oldClose;
        proceedAfterCorrect();
      };
      return;
    }

    proceedAfterCorrect();
  } else {
    openModal(q.wrongModal || { head:"oops…", body:"try again 😌" });
  }
};

restartBtn.onclick = () => {
  barFill.style.width = "0%";
  show(startScreen);
};

function showResults(){
  show(resultScreen);
  barFill.style.width = "100%";
  counter.innerText = `done`;

  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  meterFill.style.width = pct + "%";

  resultLines.innerHTML = "";
  const l1 = document.createElement("div");
  l1.className = "line";
  l1.innerText = `aww yes, you remembered when we first met ❤️`;
  resultLines.appendChild(l1);

  const l2 = document.createElement("div");
  l2.className = "line";
  l2.innerText = `you remembered the first gift i gave you 🥰`;
  resultLines.appendChild(l2);

  const l3 = document.createElement("div");
  l3.className = "line";
  l3.innerText = `you said yes… my heart is full 💗`;
  resultLines.appendChild(l3);

  finalCard.innerHTML =
    `💖 my love,<br><br>
     thank you for playing this little game with me.<br>
     no matter the score — you are my forever person.<br>
     i choose you, today, tomorrow, and always. 💞
     <div class="signature">— ${boyName} 🤍</div>`;
}
