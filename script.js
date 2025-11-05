const startBtn = document.getElementById("startBtn");
const quizBox = document.querySelector(".quiz-box");
const startBox = document.querySelector(".start-box");
const questionEl = document.getElementById("question");
const optionsBox = document.getElementById("options");
const scoreBox = document.getElementById("score");
const resultBox = document.querySelector(".result-box");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

let current = 0;
let score = 0;
let answered = false;

const questions = [
  { question: "HTML nima uchun ishlatiladi?", options: ["Sayt dizayni", "Web sahifani tuzish uchun", "Ma’lumotlar bazasi uchun", "Rasm chizish"], answer: "Web sahifani tuzish uchun" },
  { question: "CSS nimani anglatadi?", options: ["Creative Style System", "Cascading Style Sheets", "Color Style Syntax", "Code Styling Sheet"], answer: "Cascading Style Sheets" },
  { question: "JavaScript nima qiladi?", options: ["Ma’lumot saqlaydi", "Sahifani jonlantiradi", "Serverni boshqaradi", "Rasm yaratadi"], answer: "Sahifani jonlantiradi" },
  { question: "Python kim tomonidan yaratilgan?", options: ["Bill Gates", "Guido van Rossum", "Elon Musk", "Linus Torvalds"], answer: "Guido van Rossum" },
  { question: "Git nima uchun ishlatiladi?", options: ["Versiya nazorati uchun", "Grafika yaratish", "Kodni kompilyatsiya qilish", "Server sozlash"], answer: "Versiya nazorati uchun" },
  { question: "CSS’da rang berish uchun xossa?", options: ["color", "paint", "bg", "rgb"], answer: "color" },
  { question: "Python’da ‘print’ nima qiladi?", options: ["Matn chiqaradi", "Faylni o‘qiydi", "Ma’lumot saqlaydi", "Kod to‘xtatadi"], answer: "Matn chiqaradi" },
  { question: "JavaScript’da ‘alert()’ nima qiladi?", options: ["Bildirish oynasi chiqaradi", "Ma’lumot saqlaydi", "Kod to‘xtatadi", "Hech narsa"], answer: "Bildirish oynasi chiqaradi" },
];

startBtn.onclick = () => {
  startBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
};

function loadQuestion() {
  if (current >= questions.length) return endGame();

  answered = false;
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsBox.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, opt);
    optionsBox.appendChild(btn);
  });

  scoreBox.textContent = `Ball: ${score}`;
}

function checkAnswer(button, selected) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const allOptions = document.querySelectorAll(".option");

  if (selected === q.answer) {
    button.style.background = "#00ffae";
    button.style.color = "#000";
    score++;
  } else {
    button.style.background = "#ff3b3b";
    button.style.color = "#fff";
    allOptions.forEach(opt => {
      if (opt.textContent === q.answer) {
        opt.style.background = "#00ffae";
        opt.style.color = "#000";
      }
    });
  }

  allOptions.forEach(opt => (opt.style.pointerEvents = "none"));
  current++;
  setTimeout(loadQuestion, 1200);
}

function endGame() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  finalScore.textContent = `Sizning natijangiz: ${score}/${questions.length}`;
  startConfetti();
}

restartBtn.onclick = () => {
  resultBox.classList.add("hidden");
  startBox.classList.remove("hidden");
  score = 0;
  current = 0;
};

/* === KONFETTI === */
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const particles = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6,
    c: `hsl(${Math.random() * 360}, 100%, 50%)`,
    s: Math.random() * 3 + 1,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.fill();
      p.y += p.s;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
}
