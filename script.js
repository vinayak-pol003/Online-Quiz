// QUESTION BANK BY CATEGORY AND DIFFICULTY
const categoryQuestions = {
  Business: {
    beginner: [
      {
        question: "What does 'CEO' stand for?",
        options: ["Chief Executive Officer", "Chief Education Officer", "Central Executive Office", "Company Executive Officer"],
        answer: 0
      },
      {
        question: "Which department handles employee hiring?",
        options: ["Marketing", "Human Resources", "Sales", "Finance"],
        answer: 1
      },
      {
        question: "What is a company's main goal?",
        options: ["To make profit", "To lose money", "To stay small", "To avoid customers"],
        answer: 0
      },
      {
        question: "What is a 'brand'?",
        options: ["A type of car", "A company's image and reputation", "A financial term", "A type of product"],
        answer: 1
      },
      {
        question: "What does 'ROI' mean in business?",
        options: ["Return on Investment", "Rate of Interest", "Risk of Inflation", "Revenue on Income"],
        answer: 0
      }
    ],
    intermediate: [
      {
        question: "Which term refers to a company's net profit divided by its total assets?",
        options: ["Return on Investment", "Earnings Per Share", "Asset Turnover", "Debt Ratio"],
        answer: 0
      },
      {
        question: "What is 'market segmentation'?",
        options: ["Dividing market into groups", "Selling all products", "Ignoring customers", "Reducing prices"],
        answer: 0
      },
      {
        question: "What is a SWOT analysis?",
        options: ["Strengths, Weaknesses, Opportunities, Threats", "Sales, Work, Operations, Targets", "Systems, Workflow, Optimization, Tools", "Strategies, Wins, Outcomes, Tactics"],
        answer: 0
      },
      {
        question: "What does 'B2B' stand for?",
        options: ["Business to Business", "Buy to Build", "Back to Base", "Build to Buy"],
        answer: 0
      },
      {
        question: "What is 'supply chain management'?",
        options: ["Managing product flow from supplier to customer", "Managing employee schedules", "Managing company finances", "Managing marketing campaigns"],
        answer: 0
      }
    ],
    advanced: [
      {
        question: "What is 'venture capital'?",
        options: ["Investment in startups", "Company savings", "Government funding", "Personal loans"],
        answer: 0
      },
      {
        question: "What is 'corporate social responsibility'?",
        options: ["Company's ethical obligations", "Maximizing profits only", "Ignoring stakeholders", "Reducing employee benefits"],
        answer: 0
      },
      {
        question: "What is 'disruptive innovation'?",
        options: ["Innovation that creates new markets", "Maintaining status quo", "Following competitors", "Reducing innovation"],
        answer: 0
      },
      {
        question: "What does 'IPO' stand for?",
        options: ["Initial Public Offering", "Internal Profit Optimization", "Investment Portfolio Overview", "International Product Offering"],
        answer: 0
      },
      {
        question: "What is 'benchmarking' in business?",
        options: ["Comparing performance to industry standards", "Setting random goals", "Ignoring competitors", "Reducing benchmarks"],
        answer: 0
      }
    ]
  },
  Finance: {
    beginner: [
      {
        question: "What is money used for?",
        options: ["To buy things", "To throw away", "To hide", "To ignore"],
        answer: 0
      },
      {
        question: "What is a bank?",
        options: ["A place to keep money", "A type of food", "A school", "A hospital"],
        answer: 0
      },
      {
        question: "What does 'save' mean with money?",
        options: ["Keep money for later", "Spend all money", "Give away money", "Lose money"],
        answer: 0
      },
      {
        question: "What is 'interest'?",
        options: ["Extra money earned on savings", "Money you lose", "Money for food", "Money for clothes"],
        answer: 0
      },
      {
        question: "What is a 'budget'?",
        options: ["A plan for spending money", "A type of food", "A game", "A book"],
        answer: 0
      }
    ],
    intermediate: [
      {
        question: "What does 'ROI' stand for?",
        options: ["Rate of Interest", "Return on Investment", "Risk of Inflation", "Revenue on Income"],
        answer: 1
      },
      {
        question: "What is considered a safe investment?",
        options: ["Stocks", "Bonds", "Cryptocurrency", "Lottery"],
        answer: 1
      },
      {
        question: "What is 'diversification'?",
        options: ["Spreading investments", "Putting all money in one place", "Avoiding investments", "Losing money"],
        answer: 0
      },
      {
        question: "What is 'compound interest'?",
        options: ["Interest on interest", "Simple addition", "Money subtraction", "No interest"],
        answer: 0
      },
      {
        question: "What is 'liquidity'?",
        options: ["How easily an asset can be converted to cash", "How much money you have", "How much you spend", "How much you save"],
        answer: 0
      }
    ],
    advanced: [
      {
        question: "What is 'hedging'?",
        options: ["Reducing risk", "Increasing risk", "Ignoring risk", "Creating risk"],
        answer: 0
      },
      {
        question: "What is 'arbitrage'?",
        options: ["Buying low and selling high in different markets", "Buying and holding", "Selling at a loss", "Ignoring markets"],
        answer: 0
      },
      {
        question: "What is 'leverage' in finance?",
        options: ["Using borrowed money to invest", "Saving money", "Spending money", "Giving money away"],
        answer: 0
      },
      {
        question: "What is 'beta' in stock market?",
        options: ["Measure of volatility", "Company size", "Profit margin", "Market share"],
        answer: 0
      },
      {
        question: "What is 'quantitative easing'?",
        options: ["Central bank policy to increase money supply", "Reducing money supply", "Increasing taxes", "Decreasing interest rates manually"],
        answer: 0
      }
    ]
  },
  Coding: {
    beginner: [
      {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Markup Language"],
        answer: 1
      },
      {
        question: "What is a 'variable' in coding?",
        options: ["A storage for data", "A type of food", "A game", "A book"],
        answer: 0
      },
      {
        question: "What does CSS do?",
        options: ["Styles web pages", "Makes food", "Plays music", "Solves math"],
        answer: 0
      },
      {
        question: "What is a 'loop' in programming?",
        options: ["Repeating code", "Stopping code", "Starting code", "Ending code"],
        answer: 0
      },
      {
        question: "What is 'debugging'?",
        options: ["Finding and fixing errors", "Writing code", "Running code", "Deleting code"],
        answer: 0
      }
    ],
    intermediate: [
      {
        question: "Which language is used for web apps?",
        options: ["Python", "PHP", "JavaScript", "All"],
        answer: 3
      },
      {
        question: "What is an 'array'?",
        options: ["A collection of items", "A single item", "A type of loop", "A function"],
        answer: 0
      },
      {
        question: "What does 'API' stand for?",
        options: ["Application Programming Interface", "Advanced Programming Interface", "Automated Programming Interface", "Application Process Interface"],
        answer: 0
      },
      {
        question: "What is 'recursion'?",
        options: ["A function calling itself", "A type of loop", "A variable", "An array"],
        answer: 0
      },
      {
        question: "What is 'version control'?",
        options: ["Tracking changes in code", "Writing code", "Running code", "Deleting code"],
        answer: 0
      }
    ],
    advanced: [
      {
        question: "What is 'polymorphism'?",
        options: ["Objects taking multiple forms", "Single form", "No form", "Fixed form"],
        answer: 0
      },
      {
        question: "What is 'asynchronous programming'?",
        options: ["Non-blocking code execution", "Blocking code", "Slow code", "Fast code"],
        answer: 0
      },
      {
        question: "What is 'big O notation'?",
        options: ["Algorithm efficiency measure", "A type of loop", "A variable", "An array"],
        answer: 0
      },
      {
        question: "What is 'machine learning'?",
        options: ["AI learning from data", "Manual coding", "Simple programming", "No programming"],
        answer: 0
      },
      {
        question: "What is 'blockchain'?",
        options: ["Decentralized ledger", "Centralized database", "Simple array", "No data structure"],
        answer: 0
      }
    ]
  },
  Engineering: {
    beginner: [
      {
        question: "What is Ohm's Law?",
        options: ["V = IR", "P = IV", "E = mc^2", "a^2 + b^2 = c^2"],
        answer: 0
      },
      {
        question: "What is a 'bridge'?",
        options: ["Structure over obstacle", "Type of food", "Game", "Book"],
        answer: 0
      },
      {
        question: "What does a 'lever' do?",
        options: ["Makes work easier", "Makes work harder", "No effect", "Breaks things"],
        answer: 0
      },
      {
        question: "What is 'gravity'?",
        options: ["Force pulling things down", "Force pushing up", "No force", "Magnetic force"],
        answer: 0
      },
      {
        question: "What is a 'wheel'?",
        options: ["Round object for movement", "Square object", "No movement", "Flying object"],
        answer: 0
      }
    ],
    intermediate: [
      {
        question: "Which is NOT a type of bridge?",
        options: ["Beam", "Arch", "Cable-stayed", "Tunnel"],
        answer: 3
      },
      {
        question: "What is 'thermodynamics'?",
        options: ["Study of heat and energy", "Study of light", "Study of sound", "Study of electricity"],
        answer: 0
      },
      {
        question: "What is 'stress' in materials?",
        options: ["Force per unit area", "Type of material", "Color of material", "Size of material"],
        answer: 0
      },
      {
        question: "What is 'CAD'?",
        options: ["Computer-Aided Design", "Computer-Aided Drawing", "Computer-Aided Drafting", "All of the above"],
        answer: 3
      },
      {
        question: "What is 'fluid dynamics'?",
        options: ["Study of fluid motion", "Study of solid motion", "Study of gas motion", "Study of liquid motion"],
        answer: 0
      }
    ],
    advanced: [
      {
        question: "What is 'finite element analysis'?",
        options: ["Numerical method for solving problems", "Simple calculation", "No calculation", "Basic math"],
        answer: 0
      },
      {
        question: "What is 'control systems'?",
        options: ["Systems that manage behavior", "Systems that break", "Systems that ignore", "Systems that stop"],
        answer: 0
      },
      {
        question: "What is 'robotics'?",
        options: ["Design and use of robots", "Manual labor", "No technology", "Simple machines"],
        answer: 0
      },
      {
        question: "What is 'nanotechnology'?",
        options: ["Technology at nanoscale", "Large scale technology", "No technology", "Basic technology"],
        answer: 0
      },
      {
        question: "What is 'aerospace engineering'?",
        options: ["Engineering for aircraft and spacecraft", "Ground engineering", "Water engineering", "No engineering"],
        answer: 0
      }
    ]
  }
};

// STATE
let questions = [];
let currentIndex = 0, score = 0, timer, countdown = 15;
let timerElem, qContainer, nextBtn, scoreElem;
let userData = {};
let selectedDifficulty = '';

// LANDING -> REGISTRATION
document.getElementById('start-btn').onclick = function() {
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('registration-section').classList.remove('hidden');
};

// BACK TO LANDING FROM REGISTRATION
document.getElementById('back-to-landing').onclick = function() {
  document.getElementById('registration-section').classList.add('hidden');
  document.getElementById('landing').classList.remove('hidden');
};

// REGISTRATION FORM SUBMIT
document.getElementById('registration-form').onsubmit = function(e) {
  e.preventDefault();
  userData.name = document.getElementById('name').value;
  userData.email = document.getElementById('email').value;
  userData.password = document.getElementById('password').value;
  document.getElementById('registration-section').classList.add('hidden');
  document.getElementById('difficulty-section').classList.remove('hidden');
};

// BACK TO REGISTRATION FROM DIFFICULTY
document.getElementById('back-to-registration').onclick = function() {
  document.getElementById('difficulty-section').classList.add('hidden');
  document.getElementById('registration-section').classList.remove('hidden');
};

// DIFFICULTY SELECTION
document.querySelectorAll('.difficulty-btn').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedDifficulty = btn.dataset.difficulty;
    setTimeout(() => {
      document.getElementById('difficulty-section').classList.add('hidden');
      document.getElementById('category-section').classList.remove('hidden');
    }, 350);
  };
});

// BACK TO DIFFICULTY FROM CATEGORY
document.getElementById('back-to-difficulty').onclick = function() {
  document.getElementById('category-section').classList.add('hidden');
  document.getElementById('difficulty-section').classList.remove('hidden');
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
  questions = categoryQuestions[categoryName][selectedDifficulty] || [];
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

