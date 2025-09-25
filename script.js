// Quiz Data
const quizData = [
    { question: "Which language runs in a web browser?", a: "Java", b: "C", c: "Python", d: "JavaScript", correct: "d" },
    { question: "What does CSS stand for?", a: "Central Style Sheets", b: "Cascading Style Sheets", c: "Computer Style Sheets", d: "Creative Style System", correct: "b" },
    { question: "What does HTML stand for?", a: "Hypertext Markup Language", b: "Hyper Trainer Marking Language", c: "Hyper Text Marketing Language", d: "Hyper Tool Multi Language", correct: "a" },
    { question: "What year was JavaScript launched?", a: "1996", b: "1995", c: "1994", d: "none of the above", correct: "b" },
    { question: "Which company developed Java?", a: "Microsoft", b: "Sun Microsystems", c: "Oracle", d: "Google", correct: "b" },
    { question: "Which HTML tag is used to link JavaScript?", a: "<javascript>", b: "<script>", c: "<js>", d: "<code>", correct: "b" },
    { question: "What does SQL stand for?", a: "Structured Query Language", b: "Stylish Question Language", c: "Statement Question Language", d: "None of the above", correct: "a" },
    { question: "Which symbol is used for comments in JavaScript?", a: "//", b: "#", c: "", d: "/* */", correct: "a" },
    { question: "Which of these is not a programming language?", a: "Python", b: "Ruby", c: "HTML", d: "Java", correct: "c" },
    { question: "What does API stand for?", a: "Application Programming Interface", b: "Application Programming Integration", c: "Applied Program Interaction", d: "Advanced Programming Instruction", correct: "a" },
];

// HTML element selections
const homeContainer = document.getElementById("home");
const quizContainer = document.getElementById("quiz");
const quizContent = document.getElementById("quiz-content"); // New div to hold quiz questions
const startButton = document.getElementById("start-quiz");
const submitBtn = document.getElementById("submit");

let answerEls; // Defined later after a new quiz starts
let questionEl;
let a_text, b_text, c_text, d_text;
let progressBar;
let timerEl;

// Quiz state variables
let currentQuiz = 0;
let score = 0;
let timeLeft = 15;
let timer;

// Function to start a new quiz session
function startNewQuiz() {
    currentQuiz = 0;
    score = 0;

    // Show the quiz container and hide the home container
    homeContainer.style.display = "none";
    quizContainer.style.display = "block";

    // Re-initialize the quiz content HTML
    quizContainer.innerHTML = `
        <header class="quiz-title">
            <h1>Quiz App</h1>
        </header>

        <div class="quiz-header" id="quiz-content">
            <div class="progress">
                <div id="progress-bar"></div>
            </div>
            <h2 id="question">Question text</h2>
            <ul>
                <li>
                    <input type="radio" name="answer" id="a" class="answer">
                    <label for="a" id="a_text">Answer</label>
                </li>
                <li>
                    <input type="radio" name="answer" id="b" class="answer">
                    <label for="b" id="b_text">Answer</label>
                </li>
                <li>
                    <input type="radio" name="answer" id="c" class="answer">
                    <label for="c" id="c_text">Answer</label>
                </li>
                <li>
                    <input type="radio" name="answer" id="d" class="answer">
                    <label for="d" id="d_text">Answer</label>
                </li>
            </ul>
        </div>

        <div class="bottom-section">
            <div class="timer-circle">
                <span id="timer">15</span>
            </div>
            <button id="submit">Submit</button>
        </div>
    `;

    // Re-select all elements after changing the innerHTML
    questionEl = document.getElementById("question");
    a_text = document.getElementById("a_text");
    b_text = document.getElementById("b_text");
    c_text = document.getElementById("c_text");
    d_text = document.getElementById("d_text");
    answerEls = document.querySelectorAll(".answer");
    progressBar = document.getElementById("progress-bar");
    timerEl = document.getElementById("timer");
    const newSubmitBtn = document.getElementById("submit");

    newSubmitBtn.addEventListener("click", () => {
        checkAnswer();
    });

    loadQuiz();
}

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;

    updateProgress();
    resetTimer();
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) answer = answerEl.id;
    });
    return answer;
}

function checkAnswer() {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        nextQuestion();
    }
}

function nextQuestion() {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showResult();
    }
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 15;
    if (timerEl) {
        timerEl.innerText = timeLeft;
    }
    
    timer = setInterval(() => {
        timeLeft--;
        if (timerEl) {
            timerEl.innerText = timeLeft;
        }
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function updateProgress() {
    const progressPercent = ((currentQuiz) / quizData.length) * 100;
    if (progressBar) {
        progressBar.style.width = progressPercent + "%";
    }
}

function showResult() {
    clearInterval(timer);
    
    quizContainer.innerHTML = `
        <div class="final-screen">
            <header class="quiz-title">
                <h1>Quiz Completed!</h1>
            </header>
            <h2>🎉 You scored ${score}/${quizData.length}</h2>
            <p style="font-size:18px;margin-bottom:20px;">${getMessage(score)}</p>
            <button id="returnToHomeBtn">Return to Home</button>
        </div>
    `;

    const returnToHomeBtn = document.getElementById("returnToHomeBtn");
    returnToHomeBtn.addEventListener("click", goHome);
}

function getMessage(score) {
    if (score === quizData.length) return "🔥 Perfect! You're a genius!";
    else if (score > quizData.length / 2) return "👏 Great job! Keep it up!";
    else return "📚 Keep practicing and you'll improve!";
}

// Function to handle returning to the home page
function goHome() {
    // Hide the quiz container and show the home container
    quizContainer.style.display = "none";
    homeContainer.style.display = "block";
}

// Initial event listener to start the quiz from the home page
startButton.addEventListener("click", startNewQuiz);