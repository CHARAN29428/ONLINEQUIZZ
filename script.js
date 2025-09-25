// Sample Questions
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "Rome", "Berlin", "Madrid"],
    answer: 0
  },
  {
    question: "Which is the largest planet in our Solar System?",
    options: ["Earth", "Jupiter", "Saturn", "Mars"],
    answer: 1
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "J.K. Rowling", "Mark Twain"],
    answer: 1
  }
];

let current = 0, score = 0, attempted = 0, correct = 0, wrong = 0, quizOrder = [];

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const skipBtn = document.getElementById('skip-btn');
const restartBtn = document.getElementById('restart-btn');
const questionNumber = document.getElementById('question-number');

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Start Quiz
document.getElementById('start-btn').onclick = () => {
  score = 0; attempted = 0; correct = 0; wrong = 0;
  quizOrder = [...Array(questions.length).keys()];
  shuffle(quizOrder);
  current = 0;
  startScreen.style.display = "none";
  resultScreen.style.display = "none";
  quizScreen.style.display = "block";
  showQuestion();
};

function showQuestion() {
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  skipBtn.disabled = false;
  const qIndex = quizOrder[current];
  const q = questions[qIndex];
  questionNumber.textContent = `Q${current + 1} of ${questions.length}`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.classList.add('option');
    div.textContent = opt;
    div.onclick = () => selectOption(div, idx, q.answer);
    optionsEl.appendChild(div);
  });
}

function selectOption(div, idx, correctIdx) {
  const all = document.querySelectorAll('.option');
  all.forEach(opt => opt.onclick = null);
  attempted++;
  if (idx === correctIdx) {
    div.classList.add('correct');
    feedbackEl.textContent = "Correct!";
    score += 1;
    correct++;
  } else {
    div.classList.add('wrong');
    all[correctIdx].classList.add('correct');
    feedbackEl.textContent = "Wrong!";
    wrong++;
  }
  nextBtn.disabled = false;
  skipBtn.disabled = true;
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

skipBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizScreen.style.display = "none";
  resultScreen.style.display = "block";
  document.getElementById('total-questions').textContent = questions.length;
  document.getElementById('attempted').textContent = attempted;
  document.getElementById('correct').textContent = correct;
  document.getElementById('wrong').textContent = wrong;
  document.getElementById('score').textContent = score;
}

// Restart
restartBtn.onclick = () => {
  startScreen.style.display = "block";
  resultScreen.style.display = "none";
};