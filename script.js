const quizData = [
 {
    "question": "Cambodian literature spans over a millennium with early inscriptions emerging during the Angkorian era (9th–13th centuries).",
    "answer": "CAMBODIAN LITERATURE"
  },
  {
    "question": "Known as one of the greatest architectural achievements of the Angkorian era.",
    "answer": "ANGKOR WAT"
  },
  {
    "question": "Around the 14th century, this language replaced Sanskrit as the primary literary medium in Cambodia.",
    "answer": "KHMER LANGUAGE"
  },
  {
    "question": "These Buddhist places became guardians of knowledge, preserving texts on palm leaves.",
    "answer": "BUDDHIST MONASTERIES"
  },
  {
    "question": "This type of Cambodian literature tells moral stories such as 'Judge Rabbit.'",
    "answer": "FOLKTALES AND STORIES (FABULA)"
  },
  {
    "question": "These are short, memorable phrases preserving traditional wisdom through oral recitation.",
    "answer": "PROVERBS AND RIDDLES"
  },
  {
    "question": "A poetry form authored by monks that provides guidance and a code of conduct in human life.",
    "answer": "CHBAP (MONASTIC POETRY)"
  },
  {
    "question": "This Cambodian epic is taught in schools as part of the essential cultural curriculum.",
    "answer": "THE REAMKER"
  },
  {
    "question": "This Cambodian art form remains rooted in literary traditions and epic narratives.",
    "answer": "CLASSICAL DANCE AND THEATRE"
  },
  {
    "question": "This visual art in Cambodia draws inspiration from literary themes and characters.",
    "answer": "SCULPTURE AND VISUAL STORYTELLING"
  },
  {
    "question": "He founded Lan Xang in 1353, meaning 'Land of a Million Elephants.'",
    "answer": "PRINCE FA NGUM"
  },
  {
    "question": "Early Lao literature emerged from the fusion of Theravada Buddhism and vibrant oral storytelling traditions.",
    "answer": "THERAVADA BUDDHISM AND ORAL STORYTELLING"
  },
  {
    "question": "This Lao classical masterpiece flourished under royal and monastic patronage along with Thao Hung Thao Cheuang.",
    "answer": "SANG SINXAY"
  },
  {
    "question": "In Lao culture, these religious centers preserved manuscripts and served as educational hubs.",
    "answer": "TEMPLES"
  },
  {
    "question": "These manuscripts were stored respectfully in monasteries, honoring their spiritual significance.",
    "answer": "PALM LEAF MANUSCRIPTS"
  },
  {
    "question": "This tale from Laos tells the story of a poor farmer named Ngoe Tam and his wife Nhan Deep.",
    "answer": "THE MOSQUITO"
  },
  {
    "question": "In 'The Mosquito,' this old man was the genii of medicine who helped bring Nhan Deep back to life.",
    "answer": "THE OLD MAN (GENII OF MEDICINE)"
  },
  {
    "question": "In 'The Crocodile and the Five Judges,' who was the fifth judge who judged fairly without prejudice?",
    "answer": "THE RABBIT"
  },
  {
    "question": "In 'The Bed Bug and the Louse,' the girl killed both pests by soaking her bedding in this.",
    "answer": "BOILING WATER"
  },
  {
    "question": "In 'The Two Women Scrambled for a Baby,' how did the king identify the real mother?",
    "answer": "THE REAL MOTHER LET GO OF THE BABY OUT OF PITY"
  },
  {
    "question": "Indonesian literature reflects the country’s complex history, cultural diversity, and linguistic richness.",
    "answer": "INDONESIAN LITERATURE"
  },
  {
    "question": "This movement and colonization significantly influenced Indonesian literature.",
    "answer": "PROPAGANDA MOVEMENT AND COLONIZATION"
  },
  {
    "question": "The 8th to 19th-century period of Indonesian literature was influenced by these traditions.",
    "answer": "HINDU-BUDDHIST TRADITIONS"
  },
  {
    "question": "The 20th-century period of Indonesian literature was influenced by these Western ideals.",
    "answer": "INDIVIDUALISM AND COLLECTIVISM"
  },
  {
    "question": "Contemporary Indonesian literature explores themes like identity, politics, and social justice.",
    "answer": "SOCIAL JUSTICE"
  },
  {
    "question": "This 1943 poem is one of Indonesia’s most iconic works of poetry.",
    "answer": "AKU"
  },
  {
    "question": "This 1980 historical novel explores Indonesia’s struggles for independence.",
    "answer": "BUMI MANUSIA"
  },
  {
    "question": "This 1950 short story highlights social issues in Indonesia.",
    "answer": "SI DJAMAL"
  },
  {
    "question": "This legend tells the story of Princess Kadita, who transformed into the Queen of the Southern Sea.",
    "answer": "THE LEGEND OF NYI RORO KIDUL"
  },
  {
    "question": "In the legend of Nyi Roro Kidul, what color of clothing is said to attract the queen’s attention?",
    "answer": "GREEN"
  }
];
let quizOrder = [];
let currentAnswers = [];
let currentQuestion = 0;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createQuiz() {
    // If quizOrder is not set, initialize and shuffle
    if (!quizOrder.length) {
        quizOrder = Array.from({length: quizData.length}, (_, i) => i);
        shuffleArray(quizOrder);
    }
    if (!currentAnswers.length || currentAnswers.length !== quizData.length) {
        currentAnswers = new Array(quizData.length).fill("");
    }
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = '';

    quizOrder.forEach((qIdx, index) => {
        const question = quizData[qIdx];
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-container';
        if (index === 0) questionDiv.classList.add('active');

        questionDiv.innerHTML = `
            <div class="question">${index + 1}. ${question.question}</div>
            <div class="identification-input" style="display:flex;gap:8px;align-items:center;">
                <input type="text" id="input-${index}" data-q="${index}" autocomplete="off" placeholder="Type your answer..." value="${currentAnswers[index] || ''}" oninput="handleInput(${index})" />
                <button type="button" class="send-btn" id="send-${index}" onclick="sendAnswer(${index})" aria-label="Send answer" style="background:none;border:none;cursor:pointer;padding:0 6px;display:flex;align-items:center;">
                  <svg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='none' viewBox='0 0 24 24'><path fill='var(--accent)' d='M2.01 21 23 12 2.01 3 2 10l15 2-15 2z'/></svg>
                </button>
            </div>
            <div class="feedback" id="feedback-${index}" aria-live="polite"></div>
        `;
        quizContainer.appendChild(questionDiv);
    });
    // Restore any previous answers (when resetting or revisiting)
    quizOrder.forEach((qIdx, index) => {
        if (currentAnswers[index] && currentAnswers[index] !== "") {
            const input = document.getElementById(`input-${index}`);
            if (input) input.value = currentAnswers[index];
        }
    });
    // Hide score page if visible
    const scorePage = document.getElementById('scorePage');
    if (scorePage) scorePage.style.display = 'none';
    updateNavigation();
}

// For identification: handle input and update answer
function handleInput(questionIndex) {
    const input = document.getElementById(`input-${questionIndex}`);
    currentAnswers[questionIndex] = input.value;
    // Remove feedback and enable input until send is pressed
    const feedbackEl = document.getElementById(`feedback-${questionIndex}`);
    feedbackEl.textContent = '';
    input.classList.remove('correct', 'wrong');
    updateNavigation();
}

function sendAnswer(questionIndex) {
    const input = document.getElementById(`input-${questionIndex}`);
    const feedbackEl = document.getElementById(`feedback-${questionIndex}`);
    const qIdx = quizOrder[questionIndex];
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = quizData[qIdx].answer.trim().toLowerCase();
    if (userAnswer !== "") {
        input.disabled = true;
        if (userAnswer === correctAnswer) {
            feedbackEl.textContent = 'Correct!';
            feedbackEl.style.color = '#2e7d32';
            input.classList.add('correct');
        } else {
            feedbackEl.textContent = `Incorrect. Correct answer: ${quizData[qIdx].answer}`;
            feedbackEl.style.color = '#c62828';
            input.classList.add('wrong');
        }
        setTimeout(() => {
            if (questionIndex < quizData.length - 1) {
                const questions = document.querySelectorAll('.question-container');
                questions[questionIndex].classList.remove('active');
                currentQuestion = questionIndex + 1;
                questions[currentQuestion].classList.add('active');
                updateNavigation();
                // Focus the next input if not already answered
                const nextInput = document.getElementById(`input-${currentQuestion}`);
                if (nextInput && !nextInput.disabled) nextInput.focus();
            }
            // Always update navigation after answer, so submit button logic is correct
            updateNavigation();
        }, 500);
    } else {
        feedbackEl.textContent = '';
        updateNavigation();
    }
}

function checkAnswers() {
    let score = 0;
    const questions = document.querySelectorAll('.question-container');

    questions.forEach((question, index) => {
        const input = question.querySelector('input[type="text"]');
        const userAnswer = (input ? input.value.trim().toLowerCase() : "");
        const qIdx = quizOrder[index];
        const correctAnswer = quizData[qIdx].answer.trim().toLowerCase();
        input.disabled = true;
        const feedbackEl = document.getElementById(`feedback-${index}`);
        if (userAnswer === correctAnswer) {
            score++;
            feedbackEl.textContent = 'Correct!';
            feedbackEl.style.color = '#2e7d32';
        } else {
            feedbackEl.textContent = `Incorrect. Correct answer: ${quizData[qIdx].answer}`;
            feedbackEl.style.color = '#c62828';
        }
    });

    // Hide all questions
    questions.forEach(q => q.style.display = 'none');

    // Show score page
    let scorePage = document.getElementById('scorePage');
    if (!scorePage) {
        scorePage = document.createElement('div');
        scorePage.id = 'scorePage';
        scorePage.className = 'score-page';
        document.getElementById('quiz').appendChild(scorePage);
    }
    scorePage.style.display = 'flex';

    const percentage = (score / quizData.length) * 100;
    scorePage.style.backgroundColor = percentage >= 70 ? '#c8e6c9' : '#ffcdd2';
    let extraMsg = '';
    if (percentage === 100) {
        extraMsg = 'iloveyoumoree baby koo galing galing talaga';
    } else if (percentage > 80) {
        extraMsg = 'kunti nalang ma perfect mo po yan baby ko';
    } else if (percentage >= 75) {
        extraMsg = 'galing naman ng baby kooo';
    } else if (percentage >= 50) {
        extraMsg = 'kaya mo yan baby';
    }
    // Animated score counter
    scorePage.innerHTML = `<div class="score-counter" id="scoreCounter">0 / ${quizData.length}</div>`
        + `<div style="font-weight:700;font-size:1.2rem;margin-bottom:8px;">(${percentage.toFixed(2)}%)</div>`
        + (extraMsg ? `<div class="encouragement">${extraMsg}</div>` : '')
        + `<button class="retry-btn" onclick="resetQuiz()" style="margin-top:18px;display:inline-block;">Try Again</button>`;
    animateScoreCounter(score, quizData.length);
    // Confetti effect for perfect score
    if (percentage === 100) {
        showConfetti();
    }
    // Hide navigation
    document.querySelector('.submit-btn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('prevBtn').style.display = 'none';
}

// Animated score counter
function animateScoreCounter(finalScore, total) {
    const counterEl = document.getElementById('scoreCounter');
    let current = 0;
    const duration = 900;
    const step = Math.max(1, Math.floor(finalScore / 30));
    const interval = Math.max(18, Math.floor(duration / (finalScore || 1)));
    function update() {
        if (current < finalScore) {
            current += step;
            if (current > finalScore) current = finalScore;
            counterEl.textContent = `${current} / ${total}`;
            setTimeout(update, interval);
        } else {
            counterEl.textContent = `${finalScore} / ${total}`;
        }
    }
    update();
}

// Confetti effect
function showConfetti() {
    let confetti = document.querySelector('.confetti');
    if (!confetti) {
        confetti = document.createElement('div');
        confetti.className = 'confetti';
        document.body.appendChild(confetti);
    }
    confetti.innerHTML = '';
    const colors = ['#2563eb', '#16a34a', '#dc2626', '#fbbf24', '#a21caf', '#0ea5e9'];
    for (let i = 0; i < 40; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.top = '-24px';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        piece.style.animationDelay = (Math.random() * 1.2) + 's';
        confetti.appendChild(piece);
    }
    setTimeout(() => { confetti.innerHTML = ''; }, 2600);
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        const questions = document.querySelectorAll('.question-container');
        questions[currentQuestion].classList.remove('active');
        currentQuestion++;
        questions[currentQuestion].classList.add('active');
        updateNavigation();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        const questions = document.querySelectorAll('.question-container');
        questions[currentQuestion].classList.remove('active');
        currentQuestion--;
        questions[currentQuestion].classList.add('active');
        updateNavigation();
    }
}


function updateNavigation() {
  const prevBtn = document.getElementById('prevBtn');
  const submitBtn = document.querySelector('.submit-btn');
  const counter = document.getElementById('questionCounter');
  const progress = document.getElementById('progress');

  prevBtn.disabled = currentQuestion === 0;

  // Only show submit button on last question and only enable if last input is disabled (answer submitted)
  let showSubmit = false;
  let enableSubmit = false;
  if (currentQuestion === quizData.length - 1) {
    const lastInput = document.getElementById(`input-${currentQuestion}`);
    if (lastInput) {
      showSubmit = true;
      enableSubmit = lastInput.disabled && lastInput.value.trim() !== "";
    }
  }
  if (showSubmit) {
    submitBtn.style.display = 'block';
    submitBtn.disabled = !enableSubmit;
  } else {
    submitBtn.style.display = 'none';
  }

  counter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  progress.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
  // Hide next button if present
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.style.display = 'none';
  prevBtn.style.display = 'block';
}

function resetQuiz() {
    // Shuffle question order for new try
    quizOrder = Array.from({length: quizData.length}, (_, i) => i);
    shuffleArray(quizOrder);
    currentAnswers = new Array(quizData.length).fill("");
    currentQuestion = 0;
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = '';
    createQuiz();

    // Hide score page if present
    const scorePage = document.getElementById('scorePage');
    if (scorePage) scorePage.style.display = 'none';

    document.querySelector('.submit-btn').style.display = 'none';
    // Hide all retry buttons except the one on score page
    document.querySelectorAll('.retry-btn').forEach(btn => btn.style.display = 'none');
    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('prevBtn').style.display = 'block';
    updateNavigation();
}

// Initialize the quiz when the page loads
window.onload = function() {
    quizOrder = Array.from({length: quizData.length}, (_, i) => i);
    shuffleArray(quizOrder);
    currentAnswers = new Array(quizData.length).fill("");
    createQuiz();
};
