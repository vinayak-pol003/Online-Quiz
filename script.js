// QUESTION BANK BY CATEGORY
const categoryQuestions = {
  Business: [
    {
      question: "Which term refers to a company's net profit divided by its total assets?",
      options: ["Return on Investment", "Earnings Per Share", "Asset Turnover", "Debt Ratio"],
      answer: 0
    },
    {
      question: "Which function is performed by Human Resources?",
      options: ["Coding", "Marketing", "Recruitment", "Manufacturing"],
      answer: 2
    }
    // Add more Business questions here
  ],
  Finance: [
    {
      question: "What does 'ROI' stand for?",
      options: ["Rate of Interest", "Return on Investment", "Risk of Inflation", "Revenue on Income"],
      answer: 1
    },
    {
      question: "What is considered a safe investment?",
      options: ["Stocks", "Bonds", "Cryptocurrency", "Lottery"],
      answer: 1
    }
    // Add more Finance questions here
  ],
  Coding: [
    {
      question: "What does HTML stand for?",
      options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Markup Language"],
      answer: 1
    },
    {
      question: "Which language is used for web apps?",
      options: ["Python", "PHP", "JavaScript", "All"],
      answer: 3
    }
    // Add more Coding questions here
  ],
  Engineering: [
    {
      question: "What is Ohm's Law?",
      options: ["V = IR", "P = IV", "E = mc^2", "a^2 + b^2 = c^2"],
      answer: 0
    },
    {
      question: "Which is NOT a type of bridge?",
      options: ["Beam", "Arch", "Cable-stayed", "Tunnel"],
      answer: 3
    }
    // Add more Engineering questions here
  ]
};

// STATE
let questions = [];
let currentIndex = 0, score = 0, timer, countdown = 15;
let timerElem, qContainer, nextBtn, scoreElem;

// LANDING -> CATEGORY
document.getElementById('start-btn').onclick = function() {
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('category-section').classList.remove('hidden');
};

// BACK TO LANDING
document.getElementById('back-to-landing').onclick = function() {
  document.getElementById('category-section').classList.add('hidden');
  document.getElementById('landing').classList.remove('hidden');
};

// CATEGORY -> QUIZ
document.querySelectorAll('.category-btn').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    setTimeout(() => {
      document.getElementById('category-section').classList.add('hidden');
      document.getElementById('quiz-section').classList.remove('hidden');
      document.getElementById('quiz-section').innerHTML = `
        <div class="quiz-container">
          <button id="back-to-category" class="back-btn">Back</button>
          <h1 class="app-title">${btn.dataset.category} Quiz</h1>
          <div id="timer" class="timer"></div>
          <div id="question-container"></div>
          <button id="next-btn" class="next-btn hidden">Next</button>
          <div id="score-container" class="score-container hidden"></div>
        </div>
      `;
      loadCategory(btn.dataset.category);
      // BACK TO CATEGORY
      document.getElementById('back-to-category').onclick = function() {
        clearInterval(timer);
        document.getElementById('quiz-section').classList.add('hidden');
        document.getElementById('category-section').classList.remove('hidden');
      };
    }, 350);
  };
});

// SIDEBAR TOGGLE
const sidebarToggleBtn = document.getElementById('sidebar-toggle');
const sidebar = document.querySelector('.sidebar');
const mainBg = document.querySelector('.main-bg');

sidebarToggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('hidden');
  mainBg.classList.toggle('sidebar-hidden');
});

// LOAD SELECTED CATEGORY'S QUESTIONS
function loadCategory(categoryName) {
  questions = categoryQuestions[categoryName] || [];
  currentIndex = 0;
  score = 0;
  // Selectors re-assigned after dynamic content injection
  timerElem = document.getElementById('timer');
  qContainer = document.getElementById('question-container');
  nextBtn = document.getElementById('next-btn');
  scoreElem = document.getElementById('score-container');
  startQuiz();
}

// QUIZ LOGIC
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion();
  showTimer();
}

function showQuestion() {
  nextBtn.classList.add('hidden');
  scoreElem.classList.add('hidden');
  let qData = questions[currentIndex];
  qContainer.innerHTML = `
    <div class="question">${qData.question}</div>
    <ul class="options">
      ${qData.options.map((opt, idx) => `<li onclick="selectOption(${idx})">${opt}</li>`).join('')}
    </ul>
  `;
  countdown = 15;
}

function showTimer() {
  timerElem.textContent = `Time: ${countdown}s`;
  clearInterval(timer);
  timer = setInterval(() => {
    countdown--;
    timerElem.textContent = `Time: ${countdown}s`;
    if (countdown <= 0) {
      clearInterval(timer);
      lockOptions();
    }
  }, 1000);
}

window.selectOption = function(idx) {
  clearInterval(timer);
  let qData = questions[currentIndex];
  let options = qContainer.querySelectorAll('.options li');
  options.forEach((li, i) => {
    if (i === qData.answer) li.classList.add('correct');
    else if (i === idx) li.classList.add(i !== qData.answer ? 'incorrect' : 'correct');
    li.onclick = null;
  });
  if (idx === qData.answer) score++;
  showFeedback(idx === qData.answer);
};

function lockOptions() {
  let qData = questions[currentIndex];
  let options = qContainer.querySelectorAll('.options li');
  options.forEach((li, i) => {
    if (i === qData.answer) li.classList.add('correct');
    li.onclick = null;
  });
  showFeedback(false, true);
}

function showFeedback(correct, timeout = false) {
  let feedback = document.createElement('div');
  feedback.textContent = correct ? "Correct!" : (timeout ? "Time's up!" : "Incorrect!");
  feedback.className = correct ? 'correct' : 'incorrect';
  feedback.style.textAlign = 'center';
  qContainer.appendChild(feedback);

  setTimeout(() => {
    feedback.remove();
    nextBtn.classList.remove('hidden');
  }, 700);
}

document.body.addEventListener('click', function(e) {
  if (e.target && e.target.id === 'next-btn') {
    currentIndex++;
    if (currentIndex < questions.length) {
      showQuestion();
      showTimer();
    } else {
      // Show score, then change "Next" to "Back to Categories"
      showScore();
      nextBtn.textContent = "Back to Categories";
      nextBtn.classList.remove('hidden');
      // Set up redirect for final button press
      nextBtn.onclick = function() {
        // Hide quiz, show categories, reset
        document.getElementById('quiz-section').classList.add('hidden');
        document.getElementById('category-section').classList.remove('hidden');
      };
    }
  }
});

function showScore() {
  qContainer.innerHTML = '';
  timerElem.textContent = '';
  scoreElem.textContent = `Quiz Over! Score: ${score}/${questions.length}`;
  scoreElem.classList.remove('hidden');
  // Show the nextBtn for navigation
  nextBtn.classList.remove('hidden');
}

