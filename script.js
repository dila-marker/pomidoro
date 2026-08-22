let timeLeft = 1500, timerId = null, isRunning = false;
const timerElement = document.getElementById('timer');
const circle = document.getElementById('circle');

function updateDisplay() {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    timerElement.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    let percent = 100 - (timeLeft / 1500) * 100;
    circle.style.background = `conic-gradient(#9b59b6 0%, #9b59b6 ${percent}%, #2d2d2d ${percent}%, #2d2d2d 100%)`;
    if (timeLeft <= 0) { clearInterval(timerId); document.getElementById('sound').play(); isRunning = false; }
}

function startTimer() { if (isRunning) return; isRunning = true; timerId = setInterval(() => { timeLeft--; updateDisplay(); }, 1000); }

function resetTimer() { clearInterval(timerId); timeLeft = 1500; isRunning = false; updateDisplay(); }

document.addEventListener("visibilitychange", function() { if (document.hidden && isRunning) { clearInterval(timerId); isRunning = false; } });

updateDisplay();