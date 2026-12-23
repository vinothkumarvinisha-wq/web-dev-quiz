import { basicQuestions } from './questions-basic.js';
import { intermediateQuestions } from './questions-intermediate.js';
import { developerQuestions } from './questions-developer.js';
const allQuestions = {
    basic: basicQuestions,
    intermediate: intermediateQuestions,
    developer: developerQuestions
};
let currentLevel = 'basic';
let currentQuestions = [];
let currentIndex = 0, score = 0, streak = 0, timeLeft = 15;
let timerId, fiftyUsed = false, skipUsed = false;
function showLevels() {
    document.getElementById('home-screen').style.display = 'none';
    document.getElementById('level-screen').style.display = 'block';
}
function startQuiz(level) {
    currentLevel = level;
    currentQuestions = allQuestions[level];
    currentIndex = 0;
    score = 0;
    streak = 0;
    fiftyUsed = false;
    skipUsed = false;
    document.getElementById('level-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    document.getElementById('level-name').innerText = level.toUpperCase();
    showQuestion();
}
function showQuestion() {
    timeLeft = 15;
    clearInterval(timerId);
    const q = currentQuestions[currentIndex];
    document.getElementById('question').innerText = q.q;
    document.getElementById('score').innerText = String(score);
    document.getElementById('streak').innerText = String(streak);
    document.getElementById('progress-fill').style.width = `${(currentIndex / currentQuestions.length) * 100}%`;
    const box = document.getElementById('options');
    box.innerHTML = '';
    q.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'opt-btn';
        b.innerText = opt;
        b.onclick = () => checkAnswer(i, b);
        box.appendChild(b);
    });
    document.getElementById('next-btn').style.display = 'none';
    timerId = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = String(timeLeft);
        if (timeLeft <= 0) {
            clearInterval(timerId);
            nextQuestion();
        }
    }, 1000);
}
function checkAnswer(sel, btn) {
    clearInterval(timerId);
    const correct = currentQuestions[currentIndex].answer;
    const all = document.querySelectorAll('.opt-btn');
    all.forEach(b => b.disabled = true);
    if (sel === correct) {
        btn.classList.add('correct');
        score += 10;
        streak++;
        if (streak % 3 === 0) {
            score += 5;
            alert("🔥 Streak Bonus +5!");
        }
    }
    else {
        btn.classList.add('wrong');
        all[correct].classList.add('correct');
        streak = 0;
    }
    document.getElementById('score').innerText = String(score);
    document.getElementById('next-btn').style.display = 'block';
}
function useFifty() {
    if (fiftyUsed) {
        alert("Already used!");
        return;
    }
    fiftyUsed = true;
    const correct = currentQuestions[currentIndex].answer;
    let h = 0;
    document.querySelectorAll('.opt-btn').forEach((b, i) => { if (i !== correct && h < 2) {
        b.style.visibility = 'hidden';
        h++;
    } });
}
function skipQ() { if (skipUsed) {
    alert("Skip already used!");
    return;
} skipUsed = true; clearInterval(timerId); nextQuestion(); }
function nextQuestion() { currentIndex++; if (currentIndex < currentQuestions.length)
    showQuestion();
else
    showResult(); }
function showResult() {
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('final-score').innerText = `Score: ${score} / ${currentQuestions.length * 10}`;
    document.getElementById('result-msg').innerText = score >= 70 ? "Super bro! You are a Web Developer! 🔥" : "Good try, try again! 💪";
}
function goHome() { location.reload(); }
window.showLevels = showLevels;
window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.useFifty = useFifty;
window.skipQ = skipQ;
window.goHome = goHome;
