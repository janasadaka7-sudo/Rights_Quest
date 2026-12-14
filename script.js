/* ==========================================
   RIGHTS QUEST
   COMPLETE FIVE KINGDOMS GAME
========================================== */

// ==========================================
// 1. KINGDOM QUESTIONS
// ==========================================

const kingdoms = {

    equality: {
        name: "EQUALITY KINGDOM",
        image: "equality_kingdom.jpg",

        questions: [
            {
                question: "What does equality mean?",
                answers: [
                    "Everyone has the same rights and opportunities",
                    "Only some people have rights",
                    "People are treated differently",
                    "Nobody has responsibilities"
                ],
                correct: 0
            },
            {
                question: "Which document protects fundamental human rights?",
                answers: [
                    "The School Rules",
                    "The Universal Declaration of Human Rights",
                    "The Traffic Law",
                    "The Constitution of a Club"
                ],
                correct: 1
            },
            {
                question: "Should people be treated equally regardless of gender?",
                answers: [
                    "No, only some genders deserve rights",
                    "Only in certain countries",
                    "Yes, everyone deserves equal rights",
                    "Only at work"
                ],
                correct: 2
            },
            {
                question: "What is discrimination?",
                answers: [
                    "Respecting everyone's rights",
                    "Helping people",
                    "Treating everyone fairly",
                    "Unfair treatment based on personal characteristics"
                ],
                correct: 3
            },
            {
                question: "What is one way to promote equality?",
                answers: [
                    "Respecting differences and treating people fairly",
                    "Ignoring others",
                    "Excluding people",
                    "Giving rights to only a few people"
                ],
                correct: 0
            }
        ]
    },

    privacy: {
        name: "PRIVACY ZONE",
        image: "privacy_zone.jpg",

        questions: [
            {
                question: "What does the right to privacy mean?",
                answers: [
                    "Everyone can read your messages",
                    "Your personal life and information should be respected",
                    "Sharing everyone's secrets",
                    "Having no personal boundaries"
                ],
                correct: 1
            },
            {
                question: "Which of these is personal information?",
                answers: [
                    "Your favorite color",
                    "A public weather report",
                    "Your home address and phone number",
                    "A public advertisement"
                ],
                correct: 2
            },
            {
                question: "Should someone share your private photos without permission?",
                answers: [
                    "Yes, anytime",
                    "Only with strangers",
                    "Yes, for fun",
                    "No, they should respect your privacy"
                ],
                correct: 3
            },
            {
                question: "What is a good way to protect your online privacy?",
                answers: [
                    "Keep personal information private",
                    "Share your password",
                    "Accept every unknown request",
                    "Post all your private information"
                ],
                correct: 0
            },
            {
                question: "Who should have access to your private information?",
                answers: [
                    "Everyone on the internet",
                    "Only authorized people when appropriate",
                    "Any stranger",
                    "All social media users"
                ],
                correct: 1
            }
        ]
    },

    freedom: {
        name: "FREEDOM ISLAND",
        image: "freedom_island.jpg",

        questions: [
            {
                question: "What is freedom of expression?",
                answers: [
                    "Forcing people to agree",
                    "Preventing people from speaking",
                    "The right to express opinions respectfully",
                    "Controlling everyone's thoughts"
                ],
                correct: 2
            },
            {
                question: "Can people have different opinions?",
                answers: [
                    "No, everyone must agree",
                    "Only adults can have opinions",
                    "Only at school",
                    "Yes, people can have different opinions"
                ],
                correct: 3
            },
            {
                question: "What is freedom of peaceful assembly?",
                answers: [
                    "The right to gather peacefully",
                    "The right to harm others",
                    "Forcing people to attend events",
                    "Preventing peaceful meetings"
                ],
                correct: 0
            },
            {
                question: "Does freedom of expression mean you can insult others?",
                answers: [
                    "Yes, always",
                    "No, freedom should respect the rights of others",
                    "Only online",
                    "Only in public"
                ],
                correct: 1
            },
            {
                question: "Which action supports freedom?",
                answers: [
                    "Silencing different opinions",
                    "Preventing discussions",
                    "Listening to different viewpoints respectfully",
                    "Forcing everyone to think alike"
                ],
                correct: 2
            }
        ]
    },

    justice: {
        name: "JUSTICE MISSION",
        image: "justice_mission.jpg",

        questions: [
            {
                question: "What does justice mean?",
                answers: [
                    "Giving special treatment to powerful people",
                    "Ignoring people's rights",
                    "Punishing everyone equally without evidence",
                    "Treating people fairly according to the law"
                ],
                correct: 3
            },
            {
                question: "Should everyone be equal before the law?",
                answers: [
                    "Yes, everyone deserves equal legal protection",
                    "Only rich people",
                    "Only powerful people",
                    "No, laws are not for everyone"
                ],
                correct: 0
            },
            {
                question: "What is a fair trial?",
                answers: [
                    "A decision without evidence",
                    "A legal process that respects everyone's rights",
                    "A trial without listening to anyone",
                    "A decision based on rumors"
                ],
                correct: 1
            },
            {
                question: "Why is evidence important in justice?",
                answers: [
                    "It replaces the law",
                    "It is never necessary",
                    "It helps make fair and informed decisions",
                    "It allows unfair punishment"
                ],
                correct: 2
            },
            {
                question: "What should a fair legal system provide?",
                answers: [
                    "Different laws for different people",
                    "No protection for individuals",
                    "Unfair treatment",
                    "Equal protection and access to justice"
                ],
                correct: 3
            }
        ]
    },

    accessibility: {
        name: "ACCESSIBILITY WORLD",
        image: "accessibility_world.jpg",

        questions: [
            {
                question: "What does accessibility mean?",
                answers: [
                    "Making places and services usable for everyone",
                    "Preventing some people from entering",
                    "Limiting opportunities",
                    "Ignoring people's needs"
                ],
                correct: 0
            },
            {
                question: "Which feature helps wheelchair users?",
                answers: [
                    "Stairs without alternatives",
                    "Ramps and accessible entrances",
                    "Narrow doorways",
                    "Blocked pathways"
                ],
                correct: 1
            },
            {
                question: "What helps people with hearing disabilities?",
                answers: [
                    "Removing all signs",
                    "Ignoring communication needs",
                    "Sign language and captions",
                    "Making information unavailable"
                ],
                correct: 2
            },
            {
                question: "What is inclusive education?",
                answers: [
                    "Education for selected people only",
                    "Preventing students from participating",
                    "Ignoring learning differences",
                    "Providing learning opportunities for everyone"
                ],
                correct: 3
            },
            {
                question: "Why is accessibility important?",
                answers: [
                    "It helps everyone participate equally",
                    "It creates more barriers",
                    "It excludes people",
                    "It limits opportunities"
                ],
                correct: 0
            }
        ]
    }
};


// ==========================================
// 2. KINGDOM ORDER
// ==========================================

const kingdomOrder = [
    "equality",
    "privacy",
    "freedom",
    "justice",
    "accessibility"
];

let unlockedCount = Number(
    localStorage.getItem("unlockedCount") || 1
);

if (localStorage.getItem("privacyUnlocked") === "true") {
    unlockedCount = Math.max(unlockedCount, 2);
}


// ==========================================
// 3. GAME VARIABLES
// ==========================================

let currentKingdom = "equality";

let currentQuestion = 0;

let score = 0;

let answered = false;

let playerName =
    localStorage.getItem("playerName") || "Hero";


// ==========================================
// 4. HTML ELEMENTS
// ==========================================

const nameModal = document.getElementById("nameModal");

const playerNameInput =
    document.getElementById("playerName");

const homeSection = document.getElementById("home");

const kingdomsSection =
    document.getElementById("kingdoms");

const gameSection =
    document.getElementById("equalityGame");

const questionText =
    document.getElementById("questionText");

const answersContainer =
    document.getElementById("answersContainer");

const scoreElement =
    document.getElementById("score");

const questionNumber =
    document.getElementById("questionNumber");

const totalQuestions =
    document.getElementById("totalQuestions");

const feedback =
    document.getElementById("feedback");

const nextButton =
    document.getElementById("nextButton");

const resultScreen =
    document.getElementById("resultScreen");


// ==========================================
// 5. START ADVENTURE
// ==========================================

function startAdventure() {

    nameModal.style.display = "flex";

    setTimeout(() => {
        playerNameInput.focus();
    }, 100);
}


function closeModal() {

    nameModal.style.display = "none";
}


function enterGame() {

    if (playerNameInput.value.trim() !== "") {
        playerName = playerNameInput.value.trim();
    }

    localStorage.setItem("playerName", playerName);

    closeModal();

    kingdomsSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 6. UPDATE KINGDOM CARDS
// ==========================================

function updateKingdomCards() {

    const cards = document.querySelectorAll(".kingdom-card");

    cards.forEach((card, index) => {

        const isUnlocked = index < unlockedCount;

        card.style.opacity = isUnlocked ? "1" : "0.55";

        card.style.position = "relative";

        card.style.cursor = isUnlocked ? "pointer" : "not-allowed";

        let lock = card.querySelector(".kingdom-lock");

        if (!isUnlocked) {

            if (!lock) {

                lock = document.createElement("div");

                lock.className = "kingdom-lock";

                lock.textContent = "🔒 LOCKED";

                lock.style.cssText = `
                    margin-top: 15px;
                    padding: 8px 15px;
                    border: 1px solid #ffd36a;
                    border-radius: 20px;
                    color: #ffd36a;
                    font-weight: bold;
                `;

                card.appendChild(lock);
            }

        } else if (lock) {

            lock.remove();
        }

    });
}


// ==========================================
// 7. CONNECT KINGDOM CARDS
// ==========================================

function connectKingdomCards() {

    const cards = document.querySelectorAll(".kingdom-card");

    cards.forEach((card, index) => {

        const kingdomKey = kingdomOrder[index];

        // First card already has onclick in HTML.
        if (index === 0) return;

        card.addEventListener("click", function () {

            openKingdom(kingdomKey);

        });

    });
}


// ==========================================
// 8. OPEN KINGDOM
// ==========================================

function openKingdom(kingdomName) {

    const kingdomIndex = kingdomOrder.indexOf(kingdomName);

    if (kingdomIndex === -1) return;

    if (kingdomIndex >= unlockedCount) {

        alert(
            "🔒 This kingdom is locked!\n\n" +
            "Complete the previous kingdom with 5/5 to unlock it."
        );

        return;
    }

    currentKingdom = kingdomName;

    currentQuestion = 0;

    score = 0;

    if (homeSection) {
        homeSection.style.display = "none";
    }

    if (kingdomsSection) {
        kingdomsSection.style.display = "none";
    }

    if (resultScreen) {
        resultScreen.style.display = "none";
    }

    gameSection.style.display = "block";

    // Change kingdom title and background.

    const subtitle = gameSection.querySelector(".subtitle");

    const title = gameSection.querySelector(".game-container h1");

    subtitle.textContent =
        "✦ " + kingdoms[kingdomName].name + " ✦";

    title.textContent =
        "THE QUEST FOR " + kingdoms[kingdomName].name.replace(" KINGDOM", "");

    gameSection.style.background = `
        linear-gradient(#080b20bb, #080b20ee),
        url("${kingdoms[kingdomName].image}") center/cover no-repeat
    `;

    showQuestion();

    gameSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 9. SHOW QUESTION
// ==========================================

function showQuestion() {

    answered = false;

    const question =
        kingdoms[currentKingdom].questions[currentQuestion];

    questionText.textContent = question.question;

    questionNumber.textContent = currentQuestion + 1;

    totalQuestions.textContent = 5;

    scoreElement.textContent = score;

    feedback.textContent = "";

    feedback.className = "feedback";

    nextButton.disabled = true;

    nextButton.style.display = "inline-block";

    answersContainer.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent = answer;

        button.addEventListener("click", function () {

            checkAnswer(index, button);

        });

        answersContainer.appendChild(button);

    });
}


// ==========================================
// 10. CHECK ANSWER
// ==========================================

function checkAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const question =
        kingdoms[currentKingdom].questions[currentQuestion];

    const correctIndex = question.correct;

    const allButtons =
        answersContainer.querySelectorAll(".answer-btn");

    allButtons.forEach(button => {

        button.disabled = true;

    });

    if (selectedIndex === correctIndex) {

        score++;

        selectedButton.classList.add("correct");

        feedback.textContent =
            "✓ Correct Answer! Well done, " + playerName + "!";

        feedback.style.color = "#38d67a";

        playSound(true);

    } else {

        selectedButton.classList.add("wrong");

        allButtons[correctIndex].classList.add("correct");

        feedback.textContent =
            "✗ Wrong Answer! Keep learning and try again.";

        feedback.style.color = "#ff6262";

        playSound(false);
    }

    scoreElement.textContent = score;

    nextButton.disabled = false;
}


// ==========================================
// 11. NEXT QUESTION
// ==========================================

function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    if (
        currentQuestion <
        kingdoms[currentKingdom].questions.length
    ) {

        showQuestion();

    } else {

        finishGame();

    }
}



function finishGame() {

    gameSection.style.display = "none";

    resultScreen.style.display = "flex";

    const currentIndex =
        kingdomOrder.indexOf(currentKingdom);

    const nextKingdom =
        kingdomOrder[currentIndex + 1];

    const kingdomName =
        kingdoms[currentKingdom].name;

    if (score === 5) {

        if (currentIndex + 1 < kingdomOrder.length) {

            unlockedCount = Math.max(
                unlockedCount,
                currentIndex + 2
            );

            localStorage.setItem(
                "unlockedCount",
                unlockedCount
            );

            if (nextKingdom === "privacy") {
                localStorage.setItem(
                    "privacyUnlocked",
                    "true"
                );
            }
        }

        updateKingdomCards();

        playVictorySound();

        startConfetti();

        // FINAL VICTORY

        if (!nextKingdom) {

            resultScreen.innerHTML = `

                <div class="result-card victory">

                    <h1>🏆 LEGENDARY VICTORY! 🏆</h1>

                    <h2>${escapeHTML(playerName)}</h2>

                    <h1>5 / 5</h1>

                    <p>You conquered ${kingdomName}!</p>

                    <div class="unlock-message">

                        🌟 ALL FIVE KINGDOMS COMPLETED! 🌟

                        <h2>YOU ARE A RIGHTS CHAMPION!</h2>

                        <p>
                            Congratulations!
                            You have successfully completed
                            your journey through all five kingdoms.
                        </p>

                        <p>
                            You understand the importance of
                            Equality, Privacy, Freedom,
                            Justice and Accessibility.
                        </p>

                        <h2>
                            YOU ARE A TRUE DEFENDER OF HUMAN RIGHTS!
                        </h2>

                        <p>
                            The world of humanity is restored!
                        </p>

                    </div>

                    <button class="start-btn"
                        onclick="backToKingdoms()">

                        RETURN TO THE KINGDOMS

                    </button>

                </div>

            `;

            return;
        }

        // NORMAL VICTORY

        resultScreen.innerHTML = `

            <div class="result-card victory">

                <h1>🏆 CONGRATULATIONS! 🏆</h1>

                <h2>${escapeHTML(playerName)}, YOU WON!</h2>

                <p>You successfully conquered</p>

                <h2>${kingdomName}</h2>

                <h1>⭐ 5 / 5 ⭐</h1>

                <p>
                    Perfect Score!
                    You are a true Rights Champion!
                </p>

                <div class="unlock-message">

                    🔓 NEW KINGDOM UNLOCKED!

                    <h2>${kingdoms[nextKingdom].name}</h2>

                    <p>Your next adventure is waiting!</p>

                </div>

                <button
                    class="start-btn"
                    onclick="openKingdom('${nextKingdom}')">

                    ENTER THE NEXT KINGDOM ➜

                </button>

                <button
                    class="explore-btn"
                    onclick="backToKingdoms()">

                    BACK TO KINGDOMS

                </button>

            </div>

        `;

    } else {

        resultScreen.innerHTML = `

            <div class="result-card">

                <h1>MISSION COMPLETED!</h1>

                <h2>${escapeHTML(playerName)}</h2>

                <h1>${score} / 5</h1>

                <p>
                    You need 5/5 to unlock the next kingdom.
                </p>

                <p>
                    Don't give up!
                    Try again and become a Rights Champion.
                </p>

                <button
                    class="start-btn"
                    onclick="restartGame()">

                    TRY AGAIN ↻

                </button>

                <button
                    class="explore-btn"
                    onclick="backToKingdoms()">

                    BACK TO KINGDOMS

                </button>

            </div>

        `;
    }
}

// ==========================================
// 13. RESTART GAME
// ==========================================

function restartGame() {

    currentQuestion = 0;

    score = 0;

    resultScreen.style.display = "none";

    gameSection.style.display = "block";

    showQuestion();

    gameSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 14. BACK TO KINGDOMS
// ==========================================

function backToKingdoms() {

    gameSection.style.display = "none";

    resultScreen.style.display = "none";

    homeSection.style.display = "block";

    kingdomsSection.style.display = "block";

    updateKingdomCards();

    kingdomsSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// 15. ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });
}


// ==========================================
// 16. ANSWER SOUND
// ==========================================

function playSound(correct) {

    try {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        const audioContext = new AudioContext();

        const oscillator = audioContext.createOscillator();

        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);

        gainNode.connect(audioContext.destination);

        oscillator.type = "sine";

        oscillator.frequency.value =
            correct ? 700 : 220;

        gainNode.gain.setValueAtTime(
            0.2,
            audioContext.currentTime
        );

        gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + 0.4
        );

        oscillator.start();

        oscillator.stop(audioContext.currentTime + 0.4);

        oscillator.onended = () => audioContext.close();

    } catch (error) {

        console.log("Audio unavailable");

    }
}


// ==========================================
// 17. VICTORY SOUND
// ==========================================

function playVictorySound() {

    try {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        const audioContext = new AudioContext();

        const notes = [523, 659, 784, 1046];

        notes.forEach((frequency, index) => {

            const oscillator = audioContext.createOscillator();

            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);

            gainNode.connect(audioContext.destination);

            oscillator.type = "triangle";

            oscillator.frequency.value = frequency;

            const startTime =
                audioContext.currentTime + index * 0.2;

            gainNode.gain.setValueAtTime(
                0.2,
                startTime
            );

            gainNode.gain.exponentialRampToValueAtTime(
                0.01,
                startTime + 0.3
            );

            oscillator.start(startTime);

            oscillator.stop(startTime + 0.3);

        });

        setTimeout(() => audioContext.close(), 1500);

    } catch (error) {

        console.log("Victory sound unavailable");

    }
}


// ==========================================
// 18. CONFETTI CELEBRATION
// ==========================================

function startConfetti() {

    const colors = [
        "#FFD700",
        "#FF4D6D",
        "#00D4FF",
        "#38D67A",
        "#FFFFFF",
        "#B388FF"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.position = "fixed";

        confetti.style.top = "-15px";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.width = "10px";

        confetti.style.height = "15px";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animation =
            `confettiFall ${Math.random() * 3 + 3}s linear forwards`;

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 6500);

    }
}


// ==========================================
// 19. KEYBOARD EVENTS
// ==========================================

playerNameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        enterGame();

    }

});


nameModal.addEventListener("click", function (event) {

    if (event.target === nameModal) {

        closeModal();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// ==========================================
// 20. INITIALIZE GAME
// ==========================================

connectKingdomCards();

updateKingdomCards();

console.log("RIGHTS QUEST: All Five Kingdoms Loaded!");
