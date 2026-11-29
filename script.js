// =========================================================
// CONFIGURATION (Target Midnight, Passcode & Letter)
// =========================================================
// November 29, 2026 at 12:00:00 AM (Month 10 = November)
//const TARGET_MIDNIGHT = new Date(2026, 10, 29, 0, 0, 0, 0);
const TARGET_MIDNIGHT = new Date(Date.now() + 10);
const PASSCODE = "2911"; // Bhavna's Birthday: 29th November

const LETTER_CONTENT = `Happy Birthday to the most special person in my life, Bhavna! 🎀

Today, on 29th November, I just want to remind you how much light, warmth, and happiness you bring everywhere you go. You are not just my favorite person—you are my best friend, my biggest supporter, and the reason so many ordinary days turn into my favorite memories.

I love every laugh we share and every moment we spend together. Out of everyone in the world, I am endlessly lucky to have you in my life.

Happy Birthday once again, pretty girl! 💖`;

// =========================================================
// LOCAL MP3 AUDIO (audio/song.mp3)
// =========================================================
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

function startMusic() {
  if (!bgMusic) return;
  bgMusic
    .play()
    .then(() => {
      if (musicLabel) musicLabel.textContent = "Pause Song";
    })
    .catch(() => {
      if (musicLabel) musicLabel.textContent = "Play Song";
    });
}

if (musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      startMusic();
    } else {
      bgMusic.pause();
      if (musicLabel) musicLabel.textContent = "Play Song";
    }
  });
}

// =========================================================
// TOAST & FLOATING EMOJIS
// =========================================================
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("roast-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function popEmoji(x, y, icon) {
  const pool = ["💅", "🎂", "⏰", "🎀", "😂", "💖", "👑"];
  const span = document.createElement("span");
  span.className = "pop-emoji";
  span.textContent = icon || pool[Math.floor(Math.random() * pool.length)];
  span.style.left = `${x || window.innerWidth / 2}px`;
  span.style.top = `${y || window.innerHeight / 2}px`;
  document.body.appendChild(span);
  setTimeout(() => span.remove(), 880);
}

// =========================================================
// 12:00 AM COUNTDOWN + ROAST LINES + YES BUTTON LOCK
// =========================================================
const ROAST_LINES = [
  "Acting chill like you're not staring at the clock right now 💅",
  "Stop poking the clock, Bhavna! Time doesn't speed up for drama queens ⏰",
  "Beauty sleep? Cancelled. We're staying awake till 12:00 AM 🦉",
  "Getting a whole year older and still dramatic as ever ✨",
  "Refreshing this page won't bribe the universe to skip to midnight 😂",
  "Overthinking your birthday outfit since last week, admit it 👗",
  "Warning: At 12:00 AM your official birthday tantrum license renews 👑",
  "99% cute, 1% battery left before midnight 🔋💖"
];

let roastIdx = 0;
let celebrated = false;

function isUnlocked() {
  return new Date().getTime() >= TARGET_MIDNIGHT.getTime();
}

function updateYesLockState() {
  const yesBtn = document.getElementById("yes-btn");
  const hint = document.getElementById("yes-lock-hint");
  if (!yesBtn) return;

  if (isUnlocked()) {
    yesBtn.classList.remove("locked");
    yesBtn.classList.add("unlocked");
    yesBtn.textContent = "YES !! 🎉";
    if (hint) {
      hint.textContent = "Unlocked! Tap YES !! to open your surprise 💖";
    }
  } else {
    yesBtn.classList.add("locked");
    yesBtn.classList.remove("unlocked");
    yesBtn.textContent = "YES 🔒";
    if (hint) {
      hint.textContent = "Unlocks automatically at 12:00 AM tonight ⏳";
    }
  }
}

function tickCountdown() {
  const now = new Date();
  const diff = TARGET_MIDNIGHT.getTime() - now.getTime();

  const card = document.getElementById("countdown-card");
  const header = document.getElementById("cd-header");
  const daysUnit = document.getElementById("days-unit");
  const roastEl = document.getElementById("cd-roast");

  updateYesLockState();

  if (isUnlocked()) {
    if (card) card.classList.add("celebrate");
    if (header) header.textContent = "🎉 IT'S 29TH NOV • HAPPY BIRTHDAY BHAVNA!! 🎉";
    if (daysUnit) daysUnit.style.display = "none";
    document.getElementById("cd-hours").textContent = "12";
    document.getElementById("cd-mins").textContent = "00";
    document.getElementById("cd-secs").textContent = "AM";
    if (roastEl) roastEl.textContent = "Officially 1 year older, still 100% iconic! Tap YES !! 💖";

    if (!celebrated) {
      celebrated = true;
      burstConfetti();
    }
    return;
  }

  if (card) card.classList.remove("celebrate");
  if (header) header.textContent = "🌙 TONIGHT 12:00 AM • 29TH NOV 🎂";

  const totalSecs = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  if (days > 0) {
    daysUnit.style.display = "flex";
    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  } else {
    daysUnit.style.display = "none";
  }

  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

function pokeClock(e) {
  const card = document.getElementById("countdown-card");
  const roastEl = document.getElementById("cd-roast");

  if (card) {
    card.classList.remove("wobble");
    void card.offsetWidth;
    card.classList.add("wobble");
  }

  roastIdx = (roastIdx + 1) % ROAST_LINES.length;
  if (roastEl) roastEl.textContent = ROAST_LINES[roastIdx];

  const x = e && e.clientX ? e.clientX : window.innerWidth / 2;
  const y = e && e.clientY ? e.clientY : 240;
  popEmoji(x, y);
}

setInterval(tickCountdown, 1000);
tickCountdown();

// =========================================================
// 15-SECOND TIME-PASS MINI-GAME ("CATCH THE CAKE")
// =========================================================
let score = 0;
let secondsLeft = 15;
let gameActive = false;
let secondInterval = null;
let spawnInterval = null;

function toggleMiniGame() {
  const panel = document.getElementById("mini-game-panel");
  const btn = document.getElementById("game-toggle-btn");
  if (!panel || !btn) return;
  const isHidden = panel.classList.contains("hidden");

  if (isHidden) {
    panel.classList.remove("hidden");
    btn.textContent = "Hide Game ✖";
  } else {
    stopMiniGame();
    panel.classList.add("hidden");
    btn.textContent = "Play Game 🎮";
  }
}

function startMiniGame() {
  const arena = document.getElementById("game-arena");
  const overlay = document.getElementById("game-overlay");
  const scoreEl = document.getElementById("game-score");
  const timerEl = document.getElementById("game-timer");

  arena.querySelectorAll(".game-item").forEach((el) => el.remove());

  score = 0;
  secondsLeft = 15;
  gameActive = true;
  scoreEl.textContent = "0";
  timerEl.textContent = "15";
  overlay.classList.add("hidden");

  spawnGameItem();
  spawnInterval = setInterval(spawnGameItem, 580);

  secondInterval = setInterval(() => {
    secondsLeft--;
    timerEl.textContent = String(secondsLeft);
    if (secondsLeft <= 0) {
      finishMiniGame();
    }
  }, 1000);
}

function spawnGameItem() {
  if (!gameActive) return;
  const arena = document.getElementById("game-arena");
  const pool = [
    { icon: "🎂", pts: 2, note: "+2 Cake secured! 🎂" },
    { icon: "🎁", pts: 3, note: "+3 VIP Birthday Gift! 🎁" },
    { icon: "🎀", pts: 2, note: "+2 Coquette points! 🎀" },
    { icon: "💅", pts: -2, note: "-2 Caught being dramatic! 💅" },
    { icon: "⏰", pts: -1, note: "-1 No sleeping before 12 AM! ⏰" }
  ];

  const pick = pool[Math.floor(Math.random() * pool.length)];
  const item = document.createElement("span");
  item.className = "game-item";
  item.textContent = pick.icon;

  const maxX = Math.max(20, arena.clientWidth - 44);
  const maxY = Math.max(20, arena.clientHeight - 44);
  item.style.left = `${Math.floor(Math.random() * maxX)}px`;
  item.style.top = `${Math.floor(Math.random() * maxY)}px`;

  item.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (!gameActive) return;
    score = Math.max(0, score + pick.pts);
    document.getElementById("game-score").textContent = String(score);
    popEmoji(e.clientX, e.clientY, pick.pts > 0 ? "✨" : "😂");
    if (pick.pts < 0) {
      showToast(pick.note);
    }
    item.remove();
  });

  arena.appendChild(item);
  setTimeout(() => {
    if (item.parentNode) item.remove();
  }, 1150);
}

function stopMiniGame() {
  gameActive = false;
  clearInterval(secondInterval);
  clearInterval(spawnInterval);
}

function finishMiniGame() {
  stopMiniGame();
  const arena = document.getElementById("game-arena");
  const overlay = document.getElementById("game-overlay");
  const resultEl = document.getElementById("game-result");

  arena.querySelectorAll(".game-item").forEach((el) => el.remove());

  if (score < 8) {
    resultEl.textContent = `Score: ${score} 😴 — Sleepyhead! Wash your face before 12 AM!`;
  } else if (score < 18) {
    resultEl.textContent = `Score: ${score} 💅 — Certified Drama Queen! Pretty decent.`;
  } else {
    resultEl.textContent = `Score: ${score} 👑 — Midnight Legend! Ready for 29th Nov!`;
    burstConfetti();
  }

  overlay.classList.remove("hidden");
}

// =========================================================
// PAGE NAVIGATION
// =========================================================
function showPage(pageId) {
  stopMiniGame();
  document.querySelectorAll(".page").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (pageId === "page-letter") {
    const letterVideo = document.querySelector("#page-letter video");
    if (letterVideo) {
      letterVideo.muted = true;
      letterVideo.currentTime = 0;
      letterVideo.play().catch(() => {});
    }
    runTypewriter();
  }

  if (pageId === "page-finale") {
    burstConfetti();
  }
}

function startSurprise() {
  const yesBtn = document.getElementById("yes-btn");

  if (!isUnlocked()) {
    if (yesBtn) {
      yesBtn.classList.remove("shake");
      void yesBtn.offsetWidth;
      yesBtn.classList.add("shake");
    }

    const hrs = document.getElementById("cd-hours").textContent;
    const mins = document.getElementById("cd-mins").textContent;
    const secs = document.getElementById("cd-secs").textContent;
    showToast(`No cheating Bhavna! Unlocks at 12:00 AM (${hrs}h ${mins}m ${secs}s left) ⏰💅`);
    popEmoji(window.innerWidth / 2, window.innerHeight * 0.65, "🔒");
    return;
  }

  startMusic();
  showPage("page-passcode");
}

// =========================================================
// PASSCODE KEYPAD (2911)
// =========================================================
let typedCode = "";

function renderDots() {
  const dots = document.querySelectorAll("#code-dots span");
  dots.forEach((dot, i) => dot.classList.toggle("filled", i < typedCode.length));
}

function tapDigit(num) {
  if (typedCode.length >= 4) return;
  typedCode += num;
  renderDots();

  if (typedCode.length === 4) {
    const hint = document.getElementById("code-hint");
    if (typedCode === PASSCODE) {
      hint.textContent = "Unlocked! 💖";
      setTimeout(() => {
        showPage("page-scrapbook");
        typedCode = "";
        renderDots();
      }, 400);
    } else {
      const box = document.getElementById("keypad-box");
      box.classList.add("shake");
      hint.textContent = "Oops! Try 2911 (29th Nov) 🎀";
      setTimeout(() => {
        box.classList.remove("shake");
        typedCode = "";
        renderDots();
      }, 650);
    }
  }
}

function resetCode() {
  typedCode = "";
  renderDots();
}

function deleteDigit() {
  typedCode = typedCode.slice(0, -1);
  renderDots();
}

// =========================================================
// WAX-SEALED ENVELOPE
// =========================================================
function openLetterEnvelope() {
  const env = document.getElementById("envelope");
  env.classList.add("opened");
  setTimeout(() => {
    showPage("page-letter");
    env.classList.remove("opened");
  }, 700);
}

// =========================================================
// TYPEWRITER LETTER
// =========================================================
let typeTimer = null;
let index = 0;

function runTypewriter() {
  const out = document.getElementById("letter-output");
  const nextBtn = document.getElementById("letter-next");
  clearInterval(typeTimer);
  out.textContent = "";
  nextBtn.classList.add("hidden");
  index = 0;

  typeTimer = setInterval(() => {
    if (index < LETTER_CONTENT.length) {
      out.textContent += LETTER_CONTENT.charAt(index);
      index++;
    } else {
      clearInterval(typeTimer);
      nextBtn.classList.remove("hidden");
    }
  }, 28);
}

function skipTypewriter() {
  const out = document.getElementById("letter-output");
  const nextBtn = document.getElementById("letter-next");
  clearInterval(typeTimer);
  out.textContent = LETTER_CONTENT;
  nextBtn.classList.remove("hidden");
}

// =========================================================
// CLEAN SVG PLACEHOLDER UNTIL LOCAL PHOTOS ARE ADDED
// =========================================================
function setSlotPlaceholder(img) {
  if (img.dataset.fallbackDone) return;
  img.dataset.fallbackDone = "true";
  const slot = img.getAttribute("data-slot");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
      <rect width="100%" height="100%" fill="#ffe5ec"/>
      <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle"
            font-family="sans-serif" font-size="16" font-weight="bold" fill="#c9184a">Paste Photo:</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle"
            font-family="monospace" font-size="12" fill="#5c3a47">${slot}</text>
    </svg>`;
  img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

document.querySelectorAll("img[data-slot]").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) {
    setSlotPlaceholder(img);
  } else {
    img.addEventListener("error", () => setSlotPlaceholder(img));
  }
});

// =========================================================
// CONFETTI
// =========================================================
const canvas = document.getElementById("confetti-canvas");

function sizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", sizeCanvas);

function burstConfetti() {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  sizeCanvas();

  const palette = ["#ff4d6d", "#ff8fab", "#ffd166", "#cdb4db", "#ffccd5"];
  const bits = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: Math.random() * 6 + 4,
    c: palette[Math.floor(Math.random() * palette.length)],
    vy: Math.random() * 3 + 2,
    vx: Math.random() * 2 - 1,
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    frame++;
    if (frame < 200) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  tick();
}
