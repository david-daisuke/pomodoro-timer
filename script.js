// Duration of each mode (in seconds)
const DURATIONS = {
  work: 25 * 60,
  break: 5 * 60,
};

const LABELS = {
  work: { status: "Time to focus", title: "Work" },
  break: { status: "Take a break", title: "Break" },
};

const els = {
  time: document.getElementById("time"),
  status: document.getElementById("status"),
  start: document.getElementById("btn-start"),
  reset: document.getElementById("btn-reset"),
  work: document.getElementById("btn-work"),
  brk: document.getElementById("btn-break"),
  auto: document.getElementById("auto-switch"),
  count: document.getElementById("count"),
};

let mode = "work";
let remaining = DURATIONS.work;
let endAt = null; // Scheduled end time (ms). Only set while running
let timerId = null;
let completed = 0;

function format(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function render() {
  const t = format(remaining);
  els.time.textContent = t;
  document.title = `${t} ${LABELS[mode].title} - Pomodoro Timer`;
  els.status.textContent = LABELS[mode].status;
  els.start.textContent = timerId ? "Pause" : "Start";
  els.work.classList.toggle("active", mode === "work");
  els.brk.classList.toggle("active", mode === "break");
  document.body.className = `mode-${mode}`;
  els.count.textContent = completed;
}

function tick() {
  // Calculated from the real clock, so it stays accurate even when the tab is in the background
  remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
  render();
  if (remaining === 0) finish();
}

function start() {
  if (timerId) return;
  unlockAudio();
  requestNotificationPermission();
  endAt = Date.now() + remaining * 1000;
  timerId = setInterval(tick, 250);
  render();
}

function pause() {
  clearInterval(timerId);
  timerId = null;
  render();
}

function reset() {
  pause();
  remaining = DURATIONS[mode];
  render();
}

function setMode(next) {
  pause();
  mode = next;
  remaining = DURATIONS[mode];
  render();
}

function finish() {
  pause();
  if (mode === "work") completed++;
  playBeep();
  notify(mode === "work" ? "Work session done! Time for a break." : "Break is over! Back to work.");

  setMode(mode === "work" ? "break" : "work");
  if (els.auto.checked) start();
}

// ---- Alert sound (no audio file needed; generated in the browser) ----
let audioCtx = null;

function unlockAudio() {
  // Browsers only allow audio after a user interaction, so set it up when Start is clicked
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

function playBeep() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  [0, 0.4, 0.8].forEach((offset) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.3, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.3);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.32);
  });
}

// ---- Browser notifications ----
function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

function notify(message) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Pomodoro Timer", { body: message });
  }
}

// ---- Button event handlers ----
els.start.addEventListener("click", () => (timerId ? pause() : start()));
els.reset.addEventListener("click", reset);
els.work.addEventListener("click", () => setMode("work"));
els.brk.addEventListener("click", () => setMode("break"));

render();
