// Get DOM elements
const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');

// Timer variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCounter = 0;

// Format time to 2 digits
function formatTime(time) {
    return time.toString().padStart(2, '0');
}

// Update display
function updateDisplay() {
    const totalMilliseconds = elapsedTime;
    
    const hours = Math.floor(totalMilliseconds / 3600000);
    const minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
    const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
    const milliseconds = Math.floor((totalMilliseconds % 1000) / 10);
    
    hoursDisplay.textContent = formatTime(hours);
    minutesDisplay.textContent = formatTime(minutes);
    secondsDisplay.textContent = formatTime(seconds);
    millisecondsDisplay.textContent = formatTime(milliseconds);
}

// Start stopwatch
function start() {
    startTime = Date.now() - elapsedTime;
    
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
    
    startBtn.disabled = true;
    stopBtn.disabled = false;
    lapBtn.disabled = false;
}

// Stop stopwatch
function stop() {
    clearInterval(timerInterval);
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
}

// Reset stopwatch
function reset() {
    clearInterval(timerInterval);
    
    startTime = 0;
    elapsedTime = 0;
    lapCounter = 0;
    
    updateDisplay();
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
    
    // Clear lap times
    lapList.innerHTML = '';
}

// Record lap time
function recordLap() {
    lapCounter++;
    
    const lapTime = elapsedTime;
    const hours = Math.floor(lapTime / 3600000);
    const minutes = Math.floor((lapTime % 3600000) / 60000);
    const seconds = Math.floor((lapTime % 60000) / 1000);
    const milliseconds = Math.floor((lapTime % 1000) / 10);
    
    const timeString = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}.${formatTime(milliseconds)}`;
    
    const lapItem = document.createElement('li');
    lapItem.innerHTML = `
        <span class="lap-number">Lap ${lapCounter}</span>
        <span class="lap-time">${timeString}</span>
    `;
    
    // Insert at the beginning of the list
    lapList.insertBefore(lapItem, lapList.firstChild);
}

// Event listeners
startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (!startBtn.disabled) {
            start();
        } else {
            stop();
        }
    } else if (e.code === 'KeyR') {
        reset();
    } else if (e.code === 'KeyL' && !lapBtn.disabled) {
        recordLap();
    }
});
