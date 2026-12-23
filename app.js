/* ============================================================
   Rizaabiii's World — application logic
   ============================================================ */
(function () {
  "use strict";

  const W = window.birthdayWorld;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STORE = "riza18-v1";
  try { localStorage.removeItem(STORE); } catch (e) {}
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } })();
  const state = Object.assign({ visited: {}, gardenFound: [], wishesOpened: [], giftsOpened: [] }, saved);
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  /* ---------------- Ambient sky ---------------- */
  function buildStars() {
    const layer = $("#starsLayer");
    if (!layer || reduceMotion) return;
    let html = "";
    for (let i = 0; i < 90; i++) {
      const s = (Math.random() * 2 + 1).toFixed(1);
      html += `<span class="star" style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;width:${s}px;height:${s}px;--dur:${(Math.random()*4+2).toFixed(1)}s;animation-delay:${(Math.random()*4).toFixed(1)}s"></span>`;
    }
    layer.innerHTML = html;
  }

  function initParticles() {
    const canvas = $("#particlesCanvas");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    let w, h, dots = [];
    function resize() {
      w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight;
      dots = [];
      const n = Math.min(45, Math.floor(w / 28));
      for (let i = 0; i < n; i++) dots.push({
        x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.8+.6,
        vx: (Math.random()-.5)*.25, vy: (Math.random()-.5)*.25,
        c: Math.random()>.5 ? "245,198,217" : "199,169,242", a: Math.random()*.5+.2
      });
    }
    function loop() {
      ctx.clearRect(0,0,w,h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x<0||d.x>w) d.vx*=-1; if (d.y<0||d.y>h) d.vy*=-1;
        ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(${d.c},${d.a})`; ctx.shadowBlur = 8; ctx.shadowColor = `rgba(${d.c},.7)`;
        ctx.fill(); ctx.shadowBlur = 0;
      }
      requestAnimationFrame(loop);
    }
    resize(); window.addEventListener("resize", resize); loop();
  }

  /* ---------------- Confetti ---------------- */
  function confettiBurst(count = 70) {
    if (reduceMotion) return;
    let canvas = $("#confettiCanvas");
    if (!canvas) { canvas = document.createElement("canvas"); canvas.id = "confettiCanvas"; document.body.appendChild(canvas); }
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colors = ["#C7A9F2","#E9DDFB","#F5C6D9","#EFA4C2","#E5C98B","#FFF8FF"];
    const parts = [];
    for (let i=0;i<count;i++) parts.push({
      x: window.innerWidth/2, y: window.innerHeight*.42,
      vx:(Math.random()-.5)*12, vy:-Math.random()*9-3,
      r:Math.random()*6+3, rot:Math.random()*Math.PI, vr:(Math.random()-.5)*.3,
      c:colors[Math.floor(Math.random()*colors.length)], life:1
    });
    let frames = 0;
    function tick(){
      ctx.clearRect(0,0,canvas.width,canvas.height); frames++;
      let alive=false;
      for(const p of parts){
        p.vy += .28; p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr; p.life-=.008;
        if(p.life<=0) continue; alive=true;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.globalAlpha=p.life;
        ctx.fillStyle=p.c; ctx.fillRect(-p.r/2,-p.r/3,p.r,p.r*.7); ctx.restore();
      }
      if(alive && frames<240) requestAnimationFrame(tick); else ctx.clearRect(0,0,canvas.width,canvas.height);
    }
    tick();
  }

  /* ---------------- Modal ---------------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openModal(title, body, opts = {}) {
    lastFocus = document.activeElement;
    $("#modalTitle").textContent = title || "";
    $("#modalBody").textContent = body || "";
    $("#modalSeal").textContent = opts.seal || "✦";
    $("#modalOk").textContent = opts.ok || "Continue";
    modal.hidden = false;
    $("#modalClose").focus();
    sfx("open");
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (modalCallback) { const cb = modalCallback; modalCallback = null; cb(); }
  }
  let modalCallback = null;
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalOk").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    else if (e.key === "Escape" && !$("#photoLightbox").hidden) closePhoto();
    else if (e.key === "ArrowLeft" && !$("#photoLightbox").hidden) openPhoto(photoIndex - 1);
    else if (e.key === "ArrowRight" && !$("#photoLightbox").hidden) openPhoto(photoIndex + 1);
  });

  /* ---------------- Sound (Web Audio, no files needed) ---------------- */
  let audioCtx = null, masterGain = null, musicNodes = [], musicOn = false;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain(); masterGain.gain.value = 0.5; masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function sfx(kind) {
    if (!ensureAudio()) return;
    const notes = kind === "open" ? [523.25, 659.25] : kind === "star" ? [880, 1174] : [392, 523];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, audioCtx.currentTime + i*0.08);
      g.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + i*0.08 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + i*0.08 + 0.5);
      o.connect(g); g.connect(masterGain); o.start(audioCtx.currentTime + i*0.08); o.stop(audioCtx.currentTime + i*0.08 + 0.55);
    });
  }
  function initMusic() {
    const audio = $("#songAudio");
    if (W.music && W.music.src) audio.src = W.music.src;
    $("#musicBtn").title = (W.music && W.music.label) || "Music";
    $("#musicBtn").setAttribute("aria-label", "Play " + ((W.music && W.music.label) || "music"));
    audio.volume = parseFloat($("#volume").value);
    audio.addEventListener("error", () => {
      $("#musicBtn").setAttribute("aria-label", "Song unavailable — tap for details");
      $("#musicBtn").title = "Song could not load. Tap for the source page.";
    });
  }
  function toggleMusic() {
    const btn = $("#musicBtn"), audio = $("#songAudio");
    if (!musicOn) {
      ensureAudio();
      audio.volume = parseFloat($("#volume").value);
      const p = audio.play();
      if (p && p.catch) p.catch(() => {
        openModal("Song unavailable", "The song could not be played right now. You can open it here instead: " + (W.music && W.music.page ? W.music.page : "the music page"), { seal: "🎵" });
      });
      musicOn = true; btn.setAttribute("aria-pressed", "true"); $("#volumeWrap").hidden = false;
    } else {
      audio.pause();
      musicOn = false; btn.setAttribute("aria-pressed", "false"); $("#volumeWrap").hidden = true;
    }
  }
  $("#musicBtn").addEventListener("click", toggleMusic);
  $("#volume").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    $("#songAudio").volume = v;
    if (masterGain) masterGain.gain.value = v;
  });

  /* ---------------- Navigation ---------------- */
  function showScreen(id) {
    if (id !== "palace") stopMic();
    $$(".screen").forEach(s => s.classList.toggle("active", s.id === "screen-" + id));
    document.body.classList.toggle("in-world", id !== "intro");
    $("#topControls").hidden = (id === "intro");
    if (state.visited[id]) markVisited(id);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }
  function markVisited(id) {
    state.visited[id] = true; persist();
    const el = $(`[data-status="${id}"]`);
    if (el) { el.textContent = "Visited"; el.classList.add("visited"); }
    if (id === "wishes" || id === "gifts") refreshCapsuleReady();
  }
  $$(".map-card, .final-path").forEach(b => b.addEventListener("click", () => {
    sfx("open"); showScreen(b.dataset.dest);
  }));
  $$(".back-map").forEach(b => b.addEventListener("click", () => showScreen("map")));
  $("#mapBtn").addEventListener("click", () => showScreen("map"));

  /* ---------------- Intro ---------------- */
  function fillIntro() {
    $("#introEyebrow").textContent = W.intro.eyebrow;
    $("#introTitle").textContent = W.intro.title;
    $("#introSubtitle").textContent = W.intro.subtitle;
    $("#openBtn").innerHTML = W.intro.button + ' <span aria-hidden="true">→</span>';
  }
  function openPortal() {
    const portal = $("#portal");
    if (portal.classList.contains("open")) return;
    portal.classList.add("open");
    sfx("open");
    if (!reduceMotion) confettiBurst(40);
    setTimeout(() => {
      showScreen("map");
      openModal("Welcome to your world", W.welcomeMessage, { seal: "✧", ok: "Let's explore" });
    }, reduceMotion ? 100 : 1100);
  }
  $("#portal").addEventListener("click", openPortal);
  $("#openBtn").addEventListener("click", openPortal);

  /* ---------------- Countdown (time-zone aware) ---------------- */
  function tzOffsetMinutes(timeZone, date) {
    try {
      const dtf = new Intl.DateTimeFormat("en-US", {
        timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      });
      const p = {}; dtf.formatToParts(date).forEach(x => p[x.type] = x.value);
      const asUTC = Date.UTC(+p.year, +p.month-1, +p.day, +p.hour, +p.minute, +p.second);
      return Math.round((asUTC - Math.floor(date.getTime()/1000)*1000) / 60000);
    } catch (e) { return 0; }
  }
  function targetTime() {
    const [y,m,d] = W.birthday.split("-").map(Number);
    const offset = tzOffsetMinutes(W.timeZone || "UTC", new Date(Date.UTC(y, m-1, d, 12)));
    return Date.UTC(y, m-1, d, 0, 0, 0) - offset*60000;
  }
  function initCountdown() {
    const target = targetTime();
    $("#sanctuaryHeading").textContent = W.sanctuary.heading;
    $("#chapterLine").textContent = W.sanctuary.chapter;
    $("#todayMessage").textContent = W.sanctuary.today;
    function tick() {
      let diff = target - Date.now();
      if (diff <= 0) {
        $("#countdown").hidden = true;
        $("#todayMessage").hidden = false;
        $("#chapterLine").textContent = W.sanctuary.begun;
        return;
      }
      const s = Math.floor(diff/1000);
      $("#cdDays").textContent = String(Math.floor(s/86400)).padStart(2,"0");
      $("#cdHours").textContent = String(Math.floor(s%86400/3600)).padStart(2,"0");
      $("#cdMinutes").textContent = String(Math.floor(s%3600/60)).padStart(2,"0");
      $("#cdSeconds").textContent = String(s%60).padStart(2,"0");
    }
    tick(); setInterval(tick, 1000);
  }

  /* ---------------- Garden ---------------- */
  const GARDEN_SYMBOLS = ["🌸","🦋","✨","💌","🪨","🌷","🌼","🦋","💫","🌸","🪨","✨"];
  function initGarden() {
    const scene = $("#gardenScene");
    const found = new Set(state.gardenFound);
    $("#gardenTotal").textContent = GARDEN_SYMBOLS.length;
    $("#gardenCompletionText").textContent = W.garden.completion;
    const spots = [
      [8,12],[38,8],[68,14],[86,38],[12,46],[45,40],[72,52],[28,72],
      [60,76],[88,70],[6,82],[46,86]
    ];
    GARDEN_SYMBOLS.forEach((sym, i) => {
      const b = document.createElement("button");
      b.className = "garden-item" + (found.has(i) ? " found" : "");
      b.style.left = spots[i][0] + "%"; b.style.top = spots[i][1] + "%";
      b.style.setProperty("--fd", (3 + Math.random()*3).toFixed(1) + "s");
      b.setAttribute("aria-label", "Discover a hidden message " + (i+1));
      b.innerHTML = `<span>${sym}</span><span class="sparkle">✦</span>`;
      b.addEventListener("click", () => {
        if (found.has(i)) return;
        found.add(i); state.gardenFound = Array.from(found); persist();
        b.classList.add("found"); sfx("star");
        const msg = W.garden.messages[i % W.garden.messages.length];
        openModal("A little note for you", msg, { seal: sym });
        updateGardenProgress();
      });
      scene.appendChild(b);
    });
    updateGardenProgress();
  }
  function updateGardenProgress() {
    $("#gardenCount").textContent = state.gardenFound.length;
    if (state.gardenFound.length >= 8) $("#wishingTree").hidden = false;
  }

  /* ---------------- Cake ---------------- */
  let candlesOut = false, micActive = false, micStream = null, micCtx = null, micRAF = null, micSource = null, micAnalyser = null;
  let candleLayout = { startX: 40, endX: 60, backY: 24.57, frontY: 26.29 };
  function buildCandles() {
    const wrap = $("#candles"); wrap.innerHTML = "";
    for (let i=0;i<18;i++) {
      const col = i % 9, row = Math.floor(i / 9);
      const x = candleLayout.startX + (candleLayout.endX - candleLayout.startX) * (col / 8);
      const y = row === 0 ? candleLayout.backY : candleLayout.frontY;
      const c = document.createElement("div"); c.className = "candle";
      c.style.left = x.toFixed(2) + "%"; c.style.top = y.toFixed(2) + "%";
      c.innerHTML = '<span class="flame"></span>'; wrap.appendChild(c);
    }
    candlesOut = false; $("#wishMessage").hidden = true; $("#relightBtn").hidden = true;
  }
  function blowOut() {
    if (candlesOut) return;
    candlesOut = true; stopMic();
    $$(".candle").forEach((c,i) => setTimeout(() => c.classList.add("out"), reduceMotion?0:i*55));
    sfx("blow");
    setTimeout(() => {
      confettiBurst(90);
      $("#wishMessage").hidden = false;
      $("#wishMessage").textContent = "Your wish is on its way...";
      $("#relightBtn").hidden = false;
    }, reduceMotion ? 50 : 1000);
  }
  $("#relightBtn").addEventListener("click", () => { buildCandles(); sfx("open"); });

  function buildSensitivity() {
    const note = $("#micNote");
    note.insertAdjacentHTML("afterend",
      `<div class="mic-sensitivity" style="text-align:center;font-size:.72rem;color:var(--lilac);margin:6px auto">
        Mic sensitivity: <input type="range" id="micSens" min="2" max="40" value="12" aria-label="Microphone sensitivity" style="width:110px;vertical-align:middle;accent-color:var(--lavender)" />
      </div>`);
  }
  async function startMic() {
    if (candlesOut) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      openModal("Microphone unavailable", "This browser can't use the microphone here. Please allow microphone access to blow out the candles.", { seal:"🎂" });
      return;
    }
    $("#listening").hidden = false; $("#blowBtn").disabled = true;
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micActive = true;
      micCtx = window.AudioContext ? new AudioContext() : (window.webkitAudioContext ? new webkitAudioContext() : null);
      if (!micCtx) throw new Error("no audio context");
      micSource = micCtx.createMediaStreamSource(micStream);
      micAnalyser = micCtx.createAnalyser(); micAnalyser.fftSize = 256;
      micSource.connect(micAnalyser);
      const data = new Uint8Array(micAnalyser.fftSize);
      let loudFrames = 0, frames = 0, baseline = 0;
      const meter = $("#micMeter"), fill = $("#micMeterFill");
      meter.hidden = false;
      function detect() {
        if (!micActive) return;
        micAnalyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i=0;i<data.length;i++){ const v=(data[i]-128)/128; sum+=v*v; }
        const rms = Math.sqrt(sum/data.length)*100;
        frames++;
        if (frames <= 25) baseline += (rms - baseline) / frames;
        const sens = parseInt($("#micSens") ? $("#micSens").value : 12, 10);
        const threshold = Math.max(baseline * 1.5 + 1.5, sens / 3);
        fill.style.width = Math.min(100, rms / (threshold * 1.4) * 100).toFixed(0) + "%";
        if (frames > 8 && (rms > threshold * 1.8 || (rms > threshold && ++loudFrames > 3))) { blowOut(); return; }
        if (rms <= threshold) loudFrames = 0;
        micRAF = requestAnimationFrame(detect);
      }
      detect();
    } catch (err) {
      stopMic();
      openModal("Microphone not available", "We couldn't access your microphone. Please allow access and try again to blow out the candles. We never record or store any audio.", { seal:"🎂" });
    }
  }
  function stopMic() {
    micActive = false;
    if (micRAF) { cancelAnimationFrame(micRAF); micRAF = null; }
    if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
    if (micSource) { try { micSource.disconnect(); } catch(e){} micSource = null; }
    if (micCtx) { micCtx.close().catch(()=>{}); micCtx = null; }
    $("#listening").hidden = true; $("#micMeter").hidden = true; $("#blowBtn").disabled = false;
  }
  $("#blowBtn").addEventListener("click", startMic);
  buildSensitivity();

  /* ---------------- Gifts ---------------- */
  function initGifts() {
    const grid = $("#giftsGrid"); grid.innerHTML = "";
    const opened = new Set(state.giftsOpened);
    W.gifts.forEach((g, i) => {
      const locked = g.id === "mystery" && opened.size < 3;
      const box = document.createElement("button");
      box.className = "gift-box" + (opened.has(i) ? " opened" : "");
      box.style.setProperty("--fd", (4 + Math.random()*2).toFixed(1) + "s");
      box.setAttribute("aria-label", "Open gift: " + g.title);
      box.innerHTML = `<span class="gift-visual">${iconFor(g.icon)}</span>
        <span class="gift-title">${g.title}</span>
        <span class="gift-tag">${opened.has(i) ? "Opened ✓" : locked ? "Locked" : "Tap to open"}</span>`;
      box.addEventListener("click", () => {
        if (locked) {
          openModal("A little locked", "This one opens after you've unwrapped a few of the other gifts. Go explore — it's worth the wait.", { seal:"🔒" });
          return;
        }
        opened.add(i); state.giftsOpened = Array.from(opened); persist();
        box.classList.add("opened"); $(".gift-tag", box).textContent = "Opened ✓";
        sfx("open"); if (!reduceMotion) confettiBurst(30);
        openModal(g.title, g.message, { seal: iconFor(g.icon), ok: "Keep it close" });
        refreshCapsuleReady();
      });
      grid.appendChild(box);
    });
  }
  function iconFor(name) {
    return ({mail:"💌",sparkles:"✨",sun:"☀️",heart:"💗",music:"🎵",gift:"🎁"})[name] || "🎁";
  }

  /* ---------------- Games ---------------- */
  function initGameTabs() {
    $$(".game-tab").forEach(tab => tab.addEventListener("click", () => {
      $$(".game-tab").forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected","false"); });
      tab.classList.add("active"); tab.setAttribute("aria-selected","true");
      $$(".game-panel").forEach(p => p.hidden = true);
      $("#game-" + tab.dataset.game).hidden = false;
      if (tab.dataset.game === "hearts") pauseHearts();
    }));
  }
  function initQuiz() {
    let idx = 0, score = 0, answered = false;
    function render() {
      const q = W.quiz[idx], area = $("#quizArea");
      area.innerHTML = `<div class="quiz-q">${q.question}</div>
        <div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option" data-i="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div>
        <div class="quiz-response" id="quizResponse"></div>`;
      $$(".quiz-option", area).forEach(b => b.addEventListener("click", () => {
        if (answered) return; answered = true;
        const choice = +b.dataset.i;
        if (choice === q.answer) score++;
        $$(".quiz-option", area).forEach(x => x.disabled = true);
        $("#quizResponse").textContent = q.responses[choice];
        sfx("star");
        setTimeout(() => {
          idx++; answered = false;
          if (idx < W.quiz.length) render(); else showScore();
        }, reduceMotion ? 300 : 1500);
      }));
    }
    function showScore() {
      const message = score === W.quiz.length ? "A perfect score — you know this world by heart. 💜"
        : score >= 3 ? "Beautiful. You know me better than I thought! ✨"
        : "Every answer was lovely. That's the only score that matters. 🌸";
      $("#quizArea").innerHTML = `<div class="quiz-score">${score} / ${W.quiz.length}</div><p class="quiz-response">${message}</p>
        <button class="btn btn-soft" id="quizRestart">Play again</button>`;
      $("#quizRestart").addEventListener("click", () => { idx=0;score=0;answered=false;render(); });
    }
    render();
  }
  let heartsTimer = null, heartsSpawn = null, heartsRunning = false, heartsScore = 0, heartsLeft = 20;
  function spawnHeart() {
    const arena = $("#heartsArena");
    const h = document.createElement("button");
    h.className = "heart"; h.textContent = "💗";
    h.setAttribute("aria-label", "Catch heart");
    h.style.left = (Math.random()*88+4) + "%"; h.style.top = (Math.random()*70+10) + "%";
    h.addEventListener("click", () => {
      if (!heartsRunning) return;
      heartsScore++; $("#heartsScore").textContent = heartsScore;
      h.classList.add("caught"); sfx("star");
      setTimeout(() => h.remove(), 300);
    });
    arena.appendChild(h);
    setTimeout(() => { if (h.parentNode) h.remove(); }, reduceMotion ? 2600 : 1800);
  }
  function startHearts() {
    if (heartsRunning) return;
    heartsRunning = true; heartsScore = 0; heartsLeft = 20;
    $("#heartsScore").textContent = "0"; $("#heartsTime").textContent = "20"; $("#heartsResult").textContent = "";
    $("#heartsArena").innerHTML = ""; $("#heartsStart").disabled = true; $("#heartsPause").disabled = false; $("#heartsPause").textContent = "Pause";
    heartsSpawn = setInterval(spawnHeart, reduceMotion ? 700 : 420);
    heartsTimer = setInterval(() => {
      heartsLeft--; $("#heartsTime").textContent = heartsLeft;
      if (heartsLeft <= 0) endHearts();
    }, 1000);
  }
  function endHearts() {
    heartsRunning = false; clearInterval(heartsTimer); clearInterval(heartsSpawn);
    $("#heartsArena").innerHTML = ""; $("#heartsStart").disabled = false; $("#heartsPause").disabled = true;
    $("#heartsResult").textContent = heartsScore >= 20 ? "Heart collector extraordinaire! 💗"
      : heartsScore >= 10 ? "So many hearts — you're beloved, truly. ✨"
      : "Every heart caught counts. Beautifully played. 🌸";
    sfx("open");
  }
  function pauseHearts() {
    if (!heartsRunning) return;
    heartsRunning = false; clearInterval(heartsTimer); clearInterval(heartsSpawn);
    $("#heartsStart").disabled = false; $("#heartsPause").disabled = true;
  }
  $("#heartsStart").addEventListener("click", startHearts);
  $("#heartsPause").addEventListener("click", pauseHearts);

  function initBoxes() {
    const row = $("#boxesRow");
    function shuffle() {
      row.innerHTML = "";
      const contents = W.mysteryBoxes.slice().sort(() => Math.random()-.5);
      for (let i=0;i<3;i++) {
        const b = document.createElement("button");
        b.className = "mystery-box"; b.textContent = "🎁"; b.style.setProperty("--fd",(3+i)+"s");
        b.setAttribute("aria-label", "Open mystery box " + (i+1));
        b.addEventListener("click", () => {
          if (b.classList.contains("revealed")) return;
          b.classList.add("revealed"); b.textContent = contents[i]; sfx("star");
        });
        row.appendChild(b);
      }
    }
    shuffle(); $("#boxesReset").addEventListener("click", shuffle);
  }

  /* ---------------- Wishes ---------------- */
  function initWishes() {
    const sky = $("#wishSky"); sky.innerHTML = "";
    const opened = new Set(state.wishesOpened);
    const spots = [];
    for (let row=0; row<3; row++) for (let col=0; col<6; col++) {
      spots.push([8 + col*16 + (row%2?4:0) + Math.random()*3, 14 + row*28 + Math.random()*6]);
    }
    W.wishes.forEach((wish, i) => {
      const s = document.createElement("button");
      s.className = "wish-star" + (opened.has(i) ? " opened" : "");
      s.style.left = spots[i][0] + "%"; s.style.top = spots[i][1] + "%";
      s.style.setProperty("--dur",(2+Math.random()*3).toFixed(1)+"s");
      s.textContent = "✦"; s.setAttribute("aria-label", "Open wish " + (i+1) + " of 18");
      s.addEventListener("click", () => {
        if (opened.has(i)) { openModal("Wish " + (i+1), wish, { seal:"✦" }); return; }
        opened.add(i); state.wishesOpened = Array.from(opened); persist();
        s.classList.add("opened"); sfx("star");
        openModal("Wish " + (i+1) + " of 18", wish, { seal:"✦", ok:"Another star lit up" });
        updateWishProgress();
      });
      sky.appendChild(s);
    });
    updateWishProgress();
  }
  function updateWishProgress() {
    $("#wishCount").textContent = state.wishesOpened.length;
    if (state.wishesOpened.length >= 18) {
      $("#constellationMessage").hidden = false;
      $("#wishCompletionText").textContent = W.completionWishes;
      $$(".wish-star").forEach(s => s.classList.add("connected"));
      markVisited("wishes");
      refreshCapsuleReady();
    }
  }

  /* ---------------- Polaroid chain ---------------- */
  let photoItems = [], photoIndex = 0;
  const IMG_RE = /\.(png|jpe?g|webp|gif|avif)$/i;
  const VID_RE = /\.(mp4|webm|mov|m4v|ogg)$/i;
  async function bucketList(bucket, prefix = "") {
    const cfg = window.supabaseConfig;
    if (!cfg || !cfg.url || !cfg.apiKey || !bucket) return [];
    try {
      const res = await fetch(`${cfg.url}/storage/v1/object/list/${encodeURIComponent(bucket)}`, {
        method: "POST",
        headers: { apikey: cfg.apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ prefix, limit: 500, sortBy: { column: "name", order: "asc" } })
      });
      if (!res.ok) return [];
      const entries = await res.json();
      let files = [];
      for (const e of entries) {
        if (e.name === ".emptyFolderPlaceholder") continue;
        if (e.metadata === null) { files = files.concat(await bucketList(bucket, prefix + e.name + "/")); continue; }
        files.push({ name: prefix + e.name, base: e.name });
      }
      return files;
    } catch (e) { return []; }
  }
  function publicUrl(bucket, name) {
    const cfg = window.supabaseConfig;
    return `${cfg.url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${name.split("/").map(encodeURIComponent).join("/")}`;
  }
  async function loadCakeImage() {
    if (!W.cake || !W.cake.imageFile) return;
    const files = await bucketList(window.supabaseConfig && window.supabaseConfig.bucket);
    const match = files.find(f => f.base.toLowerCase() === W.cake.imageFile.toLowerCase());
    if (!match) return;
    $("#cakeImage").src = publicUrl(window.supabaseConfig.bucket, match.name);
    if (W.cake.candles) { candleLayout = W.cake.candles; buildCandles(); }
  }
  async function fetchJson(url) {
    try { const r = await fetch(url); return r.ok ? await r.json() : []; } catch (e) { return []; }
  }
  async function loadPhotos() {
    const cfg = window.supabaseConfig;
    const captions = (W.photos && W.photos.captions) || {};
    const items = [];
    if (cfg && cfg.url && cfg.bucket) {
      const cakeName = (W.cake && W.cake.imageFile || "").toLowerCase();
      const files = await bucketList(cfg.bucket);
      files.filter(f => IMG_RE.test(f.base) && f.base.toLowerCase() !== cakeName).forEach(f => {
        items.push({ type: "photo", name: f.base, url: publicUrl(cfg.bucket, f.name), caption: captions[f.base] || "" });
      });
    }
    if (cfg && cfg.url && cfg.videoBucket) {
      const files = await bucketList(cfg.videoBucket);
      files.filter(f => VID_RE.test(f.base)).forEach(f => {
        items.push({ type: "video", name: f.base, url: publicUrl(cfg.videoBucket, f.name), caption: captions[f.base] || "a lovely glimpse" });
      });
    }
    const captionFromUrl = (url) => {
      try {
        const name = decodeURIComponent(url.split("?")[0].split("/").pop());
        return captions[name] || "";
      } catch (e) { return ""; }
    };
    if (!items.some(i => i.type === "photo")) {
      const seeded = await fetchJson("supabase/photos.json");
      seeded.filter(p => p && p.url).forEach(p => items.unshift({ type: "photo", url: p.url, caption: captionFromUrl(p.url) || p.caption || "" }));
      const local = await fetchJson("/api/photos");
      local.filter(n => IMG_RE.test(n)).forEach(n => items.push({ type: "photo", url: "/photos/" + encodeURIComponent(n), caption: captions[n] || "" }));
    }
    if (!items.some(i => i.type === "video")) {
      const seeded = await fetchJson("supabase/videos.json");
      seeded.filter(p => p && p.url).forEach(p => items.push({ type: "video", url: p.url, caption: captionFromUrl(p.url) || p.caption || "a lovely glimpse" }));
      const local = await fetchJson("/api/videos");
      local.filter(n => VID_RE.test(n)).forEach(n => items.push({ type: "video", url: "/videos/" + encodeURIComponent(n), caption: captions[n] || "a lovely glimpse" }));
    }
    const photos = items.filter(i => i.type === "photo");
    const videos = items.filter(i => i.type === "video");
    if (!videos.length) return photos;
    const out = [];
    const gap = (photos.length + 1) / (videos.length + 1);
    let p = 0, v = 0;
    while (p < photos.length || v < videos.length) {
      const nextVideoAt = Math.round(gap * (v + 1));
      while (p < photos.length && p < nextVideoAt) out.push(photos[p++]);
      if (v < videos.length) out.push(videos[v++]);
    }
    return out;
  }
  function initPhotos() {
    $("#photosEyebrow").textContent = W.photos.eyebrow;
    $("#photosTitle").textContent = W.photos.title;
    $("#photosLead").textContent = W.photos.lead;
    loadPhotos().then((items) => {
      photoItems = items;
      const chain = $("#photoChain");
      if (!items.length) {
        chain.innerHTML = '<p class="lead center-text">Your photos and videos will appear here once you add them.</p>';
        return;
      }
      chain.innerHTML = "";
      items.forEach((p, i) => {
        const fig = document.createElement("button");
        fig.className = "polaroid";
        fig.style.setProperty("--rot", ((i % 2 ? 1 : -1) * (2 + (i % 3))).toFixed(1) + "deg");
        fig.style.setProperty("--up", ((i % 2 ? 1 : -1) * (18 + (i % 3) * 12)).toFixed(0) + "px");
        fig.style.setProperty("--fd", (5 + (i % 4)).toFixed(1) + "s");
        fig.setAttribute("aria-label", "View " + p.type + ": " + (p.caption || ("Memory " + (i + 1))));
        const media = p.type === "video"
          ? `<video src="${esc(p.url)}#t=0.1" muted playsinline preload="auto"></video><span class="play-badge" aria-hidden="true">▶</span>`
          : `<img src="${esc(p.url)}" alt="${esc(p.caption || "simply beautiful")}" loading="lazy" />`;
        fig.innerHTML = `<span class="media-wrap">${media}</span><figcaption>${esc(p.caption || "simply beautiful")}</figcaption>`;
        if (p.type === "video") {
          const vid = $("video", fig);
          vid.addEventListener("loadedmetadata", () => { try { vid.currentTime = 0.1; } catch (e) {} });
        }
        fig.addEventListener("click", () => openPhoto(i));
        chain.appendChild(fig);
      });
    });
  }
  function openPhoto(i) {
    if (!photoItems.length) return;
    pauseLightboxVideo();
    photoIndex = (i + photoItems.length) % photoItems.length;
    const item = photoItems[photoIndex];
    const img = $("#lightboxImg"), vid = $("#lightboxVideo");
    if (item.type === "video") {
      img.hidden = true; vid.hidden = false;
      vid.src = item.url; vid.currentTime = 0;
      const play = vid.play(); if (play && play.catch) play.catch(() => {});
    } else {
      vid.hidden = true; img.hidden = false;
      img.src = item.url; img.alt = item.caption || "simply beautiful";
    }
    $("#lightboxCaption").textContent = item.caption || "simply beautiful";
    $("#photoLightbox").hidden = false;
    sfx("open");
  }
  function pauseLightboxVideo() {
    const vid = $("#lightboxVideo");
    vid.pause(); vid.removeAttribute("src"); vid.load();
  }
  function closePhoto() { pauseLightboxVideo(); $("#photoLightbox").hidden = true; }
  $("#lightboxClose").addEventListener("click", closePhoto);
  $("#lightboxPrev").addEventListener("click", () => openPhoto(photoIndex - 1));
  $("#lightboxNext").addEventListener("click", () => openPhoto(photoIndex + 1));
  $("#photoLightbox").addEventListener("click", (e) => { if (e.target.id === "photoLightbox") closePhoto(); });

  /* ---------------- Capsule / finale ---------------- */
  function refreshCapsuleReady() {
    const el = $('[data-status="capsule"]');
    const ready = state.wishesOpened.length >= 18 || state.visited.gifts || state.gardenFound.length >= 8;
    if (el && ready) { el.textContent = "Ready"; el.classList.add("ready"); }
  }
  function openCapsule() {
    $("#chest").classList.add("open"); sfx("open");
    setTimeout(() => { showScreen("finale"); startFinale(); }, reduceMotion ? 100 : 1200);
  }
  $("#chest").addEventListener("click", openCapsule);
  $("#capsuleOpenBtn").addEventListener("click", openCapsule);

  let finaleTimers = [];
  function clearFinaleTimers() { finaleTimers.forEach(clearTimeout); finaleTimers = []; }
  function later(fn, ms) { finaleTimers.push(setTimeout(fn, reduceMotion ? 30 : ms)); }
  function startFinale() {
    clearFinaleTimers();
    $("#finaleStage").hidden = false; $("#finaleReveal").hidden = true;
    $("#finaleLetter").hidden = true; $("#finalEnd").hidden = true;
    $(".mini-number").classList.remove("show"); $(".mini-butterflies").classList.remove("show");
    const line = $("#cinematicLine");
    W.finale.cinematicLines.forEach((text, i) => later(() => {
      line.textContent = text;
      if (i === 3) $(".mini-number").classList.add("show");
      if (i === 4) $(".mini-butterflies").classList.add("show");
    }, 900 + i*900));
    $("#finaleStart").hidden = false;
    $("#finaleStart").textContent = "Continue ✨";
  }
  $("#finaleStart").addEventListener("click", () => {
    clearFinaleTimers();
    $("#finaleStage").hidden = true; $("#finaleReveal").hidden = false;
    const target = $("#romanticText"); target.textContent = "";
    const words = W.finale.romanticReveal.split(" ");
    let i = 0;
    function type() {
      if (i >= words.length) return;
      target.textContent += (i ? " " : "") + words[i++];
      finaleTimers.push(setTimeout(type, reduceMotion ? 0 : 55));
    }
    type();
  });
  $("#toLetterBtn").addEventListener("click", () => {
    clearFinaleTimers();
    $("#finaleReveal").hidden = true; $("#finaleLetter").hidden = false;
    $("#letterHeading").textContent = W.birthdayLetter.heading;
    $("#letterBody").innerHTML = W.birthdayLetter.paragraphs.map(p => `<p>${p}</p>`).join("");
    $("#letterSignature").textContent = W.birthdayLetter.signature;
  });
  $("#toFinalBtn").addEventListener("click", () => {
    $("#finaleLetter").hidden = true; $("#finalEnd").hidden = false;
    $("#finalHeading").textContent = W.finale.finalHeading;
    $("#finalMessage").textContent = W.finale.finalMessage;
    confettiBurst(120); sfx("open");
  });
  $("#revisitBtn").addEventListener("click", () => { clearFinaleTimers(); showScreen("map"); });
  $("#unlockBtn").addEventListener("click", () => { markVisited("capsule"); showScreen("capsule"); });

  /* ---------------- Boot ---------------- */
  buildStars(); initParticles(); fillIntro(); initCountdown(); initMusic();
  if (W.cake && W.cake.candles) candleLayout = W.cake.candles;
  initGarden(); buildCandles(); loadCakeImage(); initGifts(); initGameTabs(); initQuiz(); initBoxes(); initWishes(); initPhotos();
  Object.keys(state.visited).forEach(markVisited);
  refreshCapsuleReady();

  const deepLink = new URLSearchParams(location.search).get("screen");
  if (deepLink && $("#screen-" + deepLink)) {
    showScreen(deepLink);
    if (deepLink === "finale") { $("#finaleStage").hidden = true; $("#finaleReveal").hidden = true; $("#finaleLetter").hidden = false; $("#letterHeading").textContent = W.birthdayLetter.heading; $("#letterBody").innerHTML = W.birthdayLetter.paragraphs.map(p => `<p>${p}</p>`).join(""); $("#letterSignature").textContent = W.birthdayLetter.signature; }
  }
})();
