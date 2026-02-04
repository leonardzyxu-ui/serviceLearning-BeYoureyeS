const quizQuestions = [
    {
        id: 1,
        question_en: "Which of the following is a KEY requirement for a usable blind road?",
        question_zh: "以下哪一种是盲道可以正常使用的关键要求？",
        options_en: ["Use expensive materials", "Park shared bikes on it", "It must be continuous", "Place a Braille sign at the end"],
        options_zh: ["选用昂贵材料", "共享单车停在盲道上", "盲道需连续无中断", "盲道终点应搭配盲文标识牌"],
        correctIndex: 2 // C
    },
    {
        id: 2,
        question_en: "Which action contributes LEAST to maintaining blind roads?",
        question_zh: "以下哪一个选项对维护盲道的贡献最小？",
        options_en: ["Strict law enforcement", "Build new ones but ignore old/broken ones", "Public awareness campaigns", "Regular inspections"],
        options_zh: ["加大执法力度", "仅投入资金新建，对老旧盲道不做检修", "开展“爱护盲道”公益宣传", "安排专人定期巡检"],
        correctIndex: 1 // B
    },
    {
        id: 3,
        question_en: "How should you help a blind person cross the street?",
        question_zh: "该如何扶盲人过马路？",
        options_en: ["Pull their cane", "Let them hold your elbow and walk slowly", "Grab their hand and run"],
        options_zh: ["拉着盲杖", "搀扶胳膊，慢慢地过", "搀扶手，尽量快过"],
        correctIndex: 1 // B
    },
    {
        id: 4,
        question_en: "What should you do when leaving a visually impaired person?",
        question_zh: "当你要离开一位视障人士时，应该：",
        options_en: ["Leave quietly", "Verbally inform them you are leaving", "Pat their shoulder"],
        options_zh: ["悄悄离开", "口头告知对方你要离开", "拍拍对方肩膀即可"],
        correctIndex: 1 // B
    },
    {
        id: 5,
        question_en: "How do you initiate a handshake with a blind person?",
        question_zh: "与视障人士握手时，应注意：",
        options_en: ["Touch their hand gently so they know you are reaching out", "Wait for them to reach out first", "Grip very tightly"],
        options_zh: ["主动伸手并触碰对方手背，让对方容易触及", "等待对方先伸手", "握手时用力一些"],
        correctIndex: 0 // A
    }
];


// --- PASTE THIS BELOW YOUR QUESTIONS ---

let currentScore = 0;

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = ''; // Clear previous

    quizQuestions.forEach((q, index) => {
        const qDiv = document.createElement('div');
        qDiv.className = "bg-white p-6 rounded-lg shadow-md mb-6";
        
        // Render Question Text (Bilingual)
        qDiv.innerHTML = `
            <h3 class="text-xl font-bold mb-4">
                <span class="lang-en">Q${q.id}: ${q.question_en}</span>
                <span class="lang-zh">问题 ${q.id}: ${q.question_zh}</span>
            </h3>
            <div id="options-${index}" class="space-y-2"></div>
            <div id="feedback-${index}" class="mt-4 font-semibold hidden"></div>
        `;

        // Render Options
        const optionsContainer = qDiv.querySelector(`#options-${index}`);
        q.options_en.forEach((optEn, i) => {
            const btn = document.createElement('button');
            btn.className = "w-full text-left p-3 border rounded hover:bg-blue-50 transition-colors flex flex-col";
            btn.innerHTML = `
                <span class="lang-en">${optEn}</span>
                <span class="lang-zh text-sm text-gray-600">${q.options_zh[i]}</span>
            `;
            btn.onclick = () => checkAnswer(index, i, q.correctIndex, btn);
            optionsContainer.appendChild(btn);
        });

        container.appendChild(qDiv);
    });
}

function checkAnswer(qIndex, userChoice, correctIndex, btnElement) {
    const feedbackEl = document.getElementById(`feedback-${qIndex}`);
    const parent = document.getElementById(`options-${qIndex}`);
    
    // Disable all buttons in this question
    const allBtns = parent.querySelectorAll('button');
    allBtns.forEach(b => b.disabled = true);

    if (userChoice === correctIndex) {
        btnElement.classList.add('bg-green-100', 'border-green-500');
        feedbackEl.innerHTML = '<span class="text-green-600">✅ Correct! / 回答正确</span>';
        currentScore++;
    } else {
        btnElement.classList.add('bg-red-100', 'border-red-500');
        // Highlight correct one
        allBtns[correctIndex].classList.add('bg-green-100', 'border-green-500');
        feedbackEl.innerHTML = '<span class="text-red-600">❌ Incorrect / 回答错误</span>';
    }
    feedbackEl.classList.remove('hidden');
}

// Render immediately if on the etiquette page
if(document.getElementById('quiz-container')) {
    renderQuiz();
}