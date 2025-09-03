// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCounter = 0;

// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapTimes = document.getElementById('lapTimes');

// Format time function
function formatTime(milliseconds) {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
}

// Update display function
function updateDisplay() {
    if (isRunning) {
        elapsedTime = Date.now() - startTime;
    }
    display.textContent = formatTime(elapsedTime);
}

// Start function
function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        
        // Update button states
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
        
        // Update button text
        startBtn.textContent = 'Running';
        pauseBtn.textContent = 'Pause';
    }
}

// Pause function
function pause() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        
        // Update button states
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
        
        // Update button text
        startBtn.textContent = 'Resume';
        pauseBtn.textContent = 'Paused';
    }
}

// Reset function
function reset() {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    lapCounter = 0;
    
    // Update display
    updateDisplay();
    
    // Reset button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    
    // Reset button text
    startBtn.textContent = 'Start';
    pauseBtn.textContent = 'Pause';
    
    // Clear lap times
    lapTimes.innerHTML = '<div class="no-laps">No lap times recorded yet!</div>';
}

// Lap function
function lap() {
    if (isRunning) {
        lapCounter++;
        const lapTime = elapsedTime;
        
        // Remove "no laps" message if it exists
        const noLapsMsg = lapTimes.querySelector('.no-laps');
        if (noLapsMsg) {
            noLapsMsg.remove();
        }
        
        // Create lap time element
        const lapElement = document.createElement('div');
        lapElement.className = 'lap-time';
        lapElement.innerHTML = `
            <span class="lap-number">Lap ${lapCounter}</span>
            <span class="lap-duration">${formatTime(lapTime)}</span>
        `;
        
        // Add to top of lap times (most recent first)
        lapTimes.insertBefore(lapElement, lapTimes.firstChild);
        
        // Add animation
        lapElement.style.opacity = '0';
        lapElement.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            lapElement.style.transition = 'all 0.3s ease';
            lapElement.style.opacity = '1';
            lapElement.style.transform = 'translateY(0)';
        }, 10);
    }
}

// Event listeners
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

// Keyboard shortcuts
document.addEventListener('keydown', (event) => {
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            if (isRunning) {
                pause();
            } else {
                start();
            }
            break;
        case 'KeyR':
            if (event.ctrlKey) {
                event.preventDefault();
                reset();
            }
            break;
        case 'KeyL':
            if (event.ctrlKey && isRunning) {
                event.preventDefault();
                lap();
            }
            break;
    }
});

// Initialize display
updateDisplay();