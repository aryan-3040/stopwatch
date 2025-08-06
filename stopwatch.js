const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let hour = 0;
let minute = 0;
let second = 0;
let intervalId = null;

function updateDisplay() {
  hourEl.textContent = String(hour).padStart(2, '0');
  minuteEl.textContent = String(minute).padStart(2, '0');
  secondEl.textContent = String(second).padStart(2, '0');
}

startBtn.addEventListener("click", () => {
  if (intervalId) return;

  intervalId = setInterval(() => {
    second++;
    if (second >= 60) {
      second = 0;
      minute++;
      if (minute >= 60) {
        minute = 0;
        hour++;
      }
    }
    updateDisplay();
  }, 1000);

  startBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  hour = 0;
  minute = 0;
  second = 0;
  updateDisplay();
  startBtn.disabled = false;
  stopBtn.disabled = true;
});
