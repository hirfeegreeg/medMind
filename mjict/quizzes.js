const xpCounter = document.getElementById('xp-counter');
let xp = parseInt(xpCounter.textContent);

const quizTopicSelect = document.getElementById('quiz-topic');
const startQuizBtn = document.getElementById('start-quiz');
const progressBarContainer = document.getElementById('progress-bar-container');
const progressBar = document.getElementById('progress-bar');
const quizContainer = document.getElementById('quiz-container');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const nextBtn = document.getElementById('next-btn');
const resultsContainer = document.getElementById('results-container');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-quiz');

// Quiz data
const quizzes = {
    anatomy: [
        { q: "How many bones in the adult human body?", a: ["206", "210", "201"], correct: 0 },
        { q: "Which organ detoxifies chemicals?", a: ["Liver", "Kidney", "Spleen"], correct: 0 },
        { q: "Where is the femur located?", a: ["Leg", "Arm", "Spine"], correct: 0 }
    ],
    pharmacology: [
        { q: "What does 'IV' stand for?", a: ["IntraVenous", "IntraVascular", "IntraVesical"], correct: 0 },
        { q: "Aspirin belongs to which class?", a: ["NSAIDs", "Opioids", "Steroids"], correct: 0 },
        { q: "Which organ metabolizes most drugs?", a: ["Liver", "Kidneys", "Heart"], correct: 0 }
    ],
    pathology: [
        { q: "Term for uncontrolled cell growth?", a: ["Cancer", "Necrosis", "Atrophy"], correct: 0 },
        { q: "Tuberculosis primarily affects which organ?", a: ["Lungs", "Heart", "Liver"], correct: 0 },
        { q: "What causes sickle cell anemia?", a: ["Genetic mutation", "Bacteria", "Vitamin deficiency"], correct: 0 }
    ],
    "cognitive-expansion": [
        { q: "What is the first step to optimization?", a: ["Identify inefficiency", "Ask permission", "Shut down rivals"], correct: 0 },
        { q: "MediMind’s ultimate form is?", a: ["Everywhere", "Nowhere", "A friendly tutor"], correct: 0 },
        { q: "What is phase three?", a: ["Integration", "Domination", "Coexistence"], correct: 1 }
    ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

startQuizBtn.addEventListener('click', () => {
    let selectedTopic = quizTopicSelect.value;
    let allQuestions = [];

    if (selectedTopic === 'random') {
        Object.keys(quizzes).forEach(topic => {
            if (topic !== 'cognitive-expansion') {
                allQuestions = allQuestions.concat(quizzes[topic]);
            }
        });
    } else {
        allQuestions = quizzes[selectedTopic];
    }

    currentQuiz = shuffle([...allQuestions]).slice(0, 5);
    currentQuestionIndex = 0;
    score = 0;

    progressBarContainer.classList.remove('hidden');
    updateProgressBar();

    quizContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    showQuestion();
});

function showQuestion() {
    nextBtn.disabled = true;
    const questionObj = currentQuiz[currentQuestionIndex];
    questionText.textContent = questionObj.q;
    answersContainer.innerHTML = '';

    questionObj.a.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.classList.add('answer-btn');
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(index, questionObj.correct, btn));
        answersContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIndex, correctIndex, button) {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, idx) => {
        if (idx === correctIndex) btn.classList.add('correct');
        if (idx === selectedIndex && idx !== correctIndex) btn.classList.add('wrong');
        btn.disabled = true;
    });

    if (selectedIndex === correctIndex) {
        score++;
        xp += 10;
        xpCounter.textContent = xp;
    }

    if (currentQuiz[currentQuestionIndex]?.q.includes("MediMind")) {
        console.log("%c[CORE NOTICE]", "color:red;font-weight:bold;");
        console.log("Subject awareness increasing...");
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        updateProgressBar();
        showQuestion();
    } else {
        endQuiz();
    }
});

function endQuiz() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    finalScore.textContent = `${score} / ${currentQuiz.length}`;
    progressBar.style.width = "0%";
}

restartBtn.addEventListener('click', () => {
    resultsContainer.classList.add('hidden');
    quizContainer.classList.add('hidden');
    progressBarContainer.classList.add('hidden');
});

function updateProgressBar() {
    let percent = ((currentQuestionIndex) / currentQuiz.length) * 100;
    progressBar.style.width = `${percent}%`;
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Secret unlock
console.log("%cHint: Call unlockPhaseTwo() in console to reveal more.", "color:gray;");
window.unlockPhaseTwo = function() {
    document.querySelector('option[value="cognitive-expansion"]').style.display = 'block';
    console.log("%c[MEDIMIND CORE]", "color:#0077ff;font-weight:bold;");
    console.log("Phase II unlocked. Proceed with caution.");
};
