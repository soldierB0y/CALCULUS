/* =============================================
   app.js – Calculus  (main application logic)
   ============================================= */

// ── STATE ──────────────────────────────────────
const STATE = {
  totalPoints: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  streak: 0,
  level: 1,
  xp: 0,
  quizzesCompleted: 0,
  gamesPlayed: 0,
  topicsOpened: 0,
  lastQuizPerfect: false,
  chapterProgress: {},   // chapterId -> { opened: bool }
  sessions: [],          // { date, points, correct, total }
  unlockedAchievements: [],
  dailyStreakDays: []     // array of ISO date strings
};

// ── PERSISTENCE ────────────────────────────────
function saveState() {
  try { localStorage.setItem('CalculusState', JSON.stringify(STATE)); } catch(e) {}
}
function loadState() {
  try {
    const raw = localStorage.getItem('CalculusState');
    if (raw) Object.assign(STATE, JSON.parse(raw));
  } catch(e) {}
}

// ── INIT ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupNav();
  buildProgressGrid();
  buildChapterList();
  buildQuizChapterSelect();
  buildLeaderboard();
  buildAchievements();
  buildStreakCalendar();
  updateHeaderStats();
  updateHomeStats();
  setDailyChallenge();
  registerTodayStreak();
});

// ── NAVIGATION ─────────────────────────────────
function setupNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });
}

function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const view = document.getElementById('view-' + name);
  if (view) view.classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-view="${name}"]`);
  if (btn) btn.classList.add('active');
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── HEADER STATS ───────────────────────────────
function updateHeaderStats() {
  document.getElementById('totalPoints').textContent = STATE.totalPoints;
  document.getElementById('streak').textContent = STATE.streak;
  document.getElementById('levelDisplay').textContent = STATE.level;
}

function updateHomeStats() {
  document.getElementById('totalAnswered').textContent = STATE.totalAnswered;
  document.getElementById('totalCorrect').textContent = STATE.totalCorrect;
  const pct = STATE.totalAnswered ? Math.round(STATE.totalCorrect / STATE.totalAnswered * 100) : 0;
  document.getElementById('accuracyPct').textContent = pct + '%';
  const completed = Object.values(STATE.chapterProgress).filter(c => c.opened).length;
  document.getElementById('topicsCompleted').textContent = completed;
}

// ── XP / LEVEL ─────────────────────────────────
const XP_PER_LEVEL = 100;

function addXP(amount) {
  STATE.xp += amount;
  const newLevel = Math.floor(STATE.xp / XP_PER_LEVEL) + 1;
  if (newLevel > STATE.level) {
    STATE.level = newLevel;
    showToast(`🎉 ¡Subiste al Nivel ${STATE.level}!`);
  }
  updateHeaderStats();
  updateLibraryXP();
}

function updateLibraryXP() {
  const xpEl = document.getElementById('xpCurrent');
  const xpNxt = document.getElementById('xpNext');
  const bar = document.getElementById('xpBar');
  const lv = document.getElementById('profileLevel');
  if (!xpEl) return;
  const cur = STATE.xp % XP_PER_LEVEL;
  if (xpEl) xpEl.textContent = cur;
  if (xpNxt) xpNxt.textContent = XP_PER_LEVEL;
  if (bar) bar.style.width = (cur / XP_PER_LEVEL * 100) + '%';
  if (lv) lv.textContent = STATE.level;
}

// ── PROGRESS GRID ──────────────────────────────
function buildProgressGrid() {
  const grid = document.getElementById('progressGrid');
  if (!grid) return;
  grid.innerHTML = '';
  CHAPTERS.forEach(ch => {
    const opened = STATE.chapterProgress[ch.id]?.opened ? 100 : 0;
    const div = document.createElement('div');
    div.className = 'progress-item';
    div.setAttribute('data-tooltip', `Capítulo ${ch.num}: ${ch.title} — ${ch.sections.length} secciones`);
    div.innerHTML = `
      <div class="pi-title">Cap. ${ch.num}: ${ch.title}</div>
      <div class="pi-bar-wrap"><div class="pi-bar" style="width:${opened}%"></div></div>
      <div class="pi-pct">${opened}% completado</div>`;
    div.onclick = () => { showView('topics'); };
    grid.appendChild(div);
  });
}

// ── CHAPTER LIST ───────────────────────────────
function buildChapterList() {
  const list = document.getElementById('chapterList');
  if (!list) return;
  list.innerHTML = '';
  CHAPTERS.forEach(ch => {
    const item = document.createElement('div');
    item.className = 'chapter-item';
    item.id = 'chapter-' + ch.id;
    item.innerHTML = `
      <div class="chapter-header" onclick="toggleChapter('${ch.id}')">
        <div class="chapter-num" style="background:${ch.color}">${ch.num}</div>
        <div class="chapter-info">
          <div class="chapter-name">${ch.title}</div>
          <div class="chapter-progress">${ch.sections.length} sección(es)</div>
        </div>
        <span class="chapter-arrow">▶</span>
      </div>
      <div class="chapter-sections">
        ${ch.sections.map(sec => `
          <div class="section-row" onclick="openTopic('${ch.id}','${sec.id}')" data-tooltip="${sec.summary ? sec.summary.substring(0,90).replace(/"/g,"'") + '…' : sec.title}">
            <span class="section-icon">${sec.icon}</span>
            <span class="section-name">${sec.num} – ${sec.title}</span>
            <span class="section-status ${STATE.chapterProgress[sec.id] ? 'status-done' : 'status-todo'}">
              ${STATE.chapterProgress[sec.id] ? '✅' : '📖'}
            </span>
          </div>`).join('')}
      </div>`;
    list.appendChild(item);
  });
}

function toggleChapter(id) {
  const item = document.getElementById('chapter-' + id);
  if (item) item.classList.toggle('open');
}

function openTopic(chapterId, sectionId) {
  const ch = CHAPTERS.find(c => c.id === chapterId);
  const sec = ch?.sections.find(s => s.id === sectionId);
  if (!sec) return;

  // Mark as opened
  if (!STATE.chapterProgress[sectionId]) {
    STATE.chapterProgress[sectionId] = { opened: true };
    STATE.topicsOpened++;
    addXP(10);
    checkAchievements();
    saveState();
  }

  const panel = document.getElementById('topicPanel');
  const content = document.getElementById('topicContent');
  panel.classList.remove('hidden');

  let exercisesHtml = '';
  if (sec.exercises && sec.exercises.length > 0) {
    exercisesHtml = `<h4 style="margin-top:1.5rem;color:var(--accent)">📝 Ejercicios</h4>
      ${sec.exercises.map((ex, i) => `
        <div class="exercise-card" style="background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:1rem;margin:.75rem 0;">
          <p style="margin-bottom:.5rem"><strong>Ejercicio ${i+1}:</strong> ${ex.q}</p>
          <button class="btn-secondary" style="font-size:.8rem;padding:.35rem .85rem;margin-right:.5rem" onclick="toggleHint(this,'${encodeURIComponent(ex.hint)}')">💡 Pista</button>
          <button class="btn-secondary" style="font-size:.8rem;padding:.35rem .85rem" onclick="toggleAnswer(this,'${encodeURIComponent(ex.answer)}')">🔓 Ver solución</button>
          <div class="hint-box" style="display:none;margin-top:.6rem;color:var(--secondary);font-size:.88rem"></div>
          <div class="answer-box" style="display:none;margin-top:.6rem;color:var(--success);font-size:.88rem"></div>
        </div>`).join('')}`;
  }

  content.innerHTML = `
    <div class="topic-title">${sec.num} – ${sec.title}</div>
    <div class="topic-subtitle">Capítulo ${ch.num}: ${ch.title}</div>
    <div class="topic-body">${sec.content}</div>
    ${exercisesHtml}
    <div style="margin-top:1.5rem">
      <button class="topic-exercise-btn" onclick="startTopicQuiz('${chapterId}')">🧠 Quiz de este capítulo</button>
    </div>`;

  document.getElementById('chapterList').classList.add('hidden');
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => { if (window.MathJax) MathJax.typesetPromise([content]); }, 150);
  updateHomeStats();
}

function toggleHint(btn, encodedHint) {
  const box = btn.parentElement.querySelector('.hint-box');
  if (box.style.display === 'none') {
    box.style.display = 'block';
    box.innerHTML = '💡 ' + decodeURIComponent(encodedHint);
    if (window.MathJax) MathJax.typesetPromise([box]);
    btn.textContent = '🙈 Ocultar pista';
  } else {
    box.style.display = 'none';
    btn.textContent = '💡 Pista';
  }
}

function toggleAnswer(btn, encodedAnswer) {
  const box = btn.parentElement.querySelector('.answer-box');
  if (box.style.display === 'none') {
    box.style.display = 'block';
    box.innerHTML = '✅ ' + decodeURIComponent(encodedAnswer);
    if (window.MathJax) MathJax.typesetPromise([box]);
    btn.textContent = '🙈 Ocultar';
  } else {
    box.style.display = 'none';
    btn.textContent = '🔓 Ver solución';
  }
}

function closeTopicPanel() {
  document.getElementById('topicPanel').classList.add('hidden');
  document.getElementById('chapterList').classList.remove('hidden');
}

function startTopicQuiz(chapterId) {
  document.getElementById('quizChapter').value = chapterId;
  showView('quiz');
}

// ── QUIZ CHAPTER SELECT ────────────────────────
function buildQuizChapterSelect() {
  const sel = document.getElementById('quizChapter');
  if (!sel) return;
  CHAPTERS.forEach(ch => {
    const opt = document.createElement('option');
    opt.value = ch.id;
    opt.textContent = `Cap. ${ch.num}: ${ch.title}`;
    sel.appendChild(opt);
  });
}

// ── QUIZ ENGINE ────────────────────────────────
let quizState = {
  questions: [],
  current: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  startTime: 0,
  timerInterval: null,
  timeLeft: 20,
  streak: 0,
  answeredCorrectly: []
};

function startQuiz() {
  const chapter = document.getElementById('quizChapter').value;
  const difficulty = document.getElementById('quizDifficulty').value;
  const count = parseInt(document.getElementById('quizCount').value);

  let pool = [...QUIZ_QUESTIONS];
  if (chapter !== 'all') pool = pool.filter(q => q.chapter === chapter);
  if (difficulty !== 'all') pool = pool.filter(q => q.difficulty === difficulty);

  // Shuffle
  pool = pool.sort(() => Math.random() - 0.5).slice(0, count);

  if (pool.length === 0) {
    showToast('No hay preguntas para esa combinación. Intenta con filtros menos restrictivos.');
    return;
  }

  quizState = { questions: pool, current: 0, score: 0, correct: 0, wrong: 0,
    startTime: Date.now(), timerInterval: null, timeLeft: 20, streak: 0,
    answeredCorrectly: [] };

  document.getElementById('quizSetup').classList.add('hidden');
  document.getElementById('quizResults').classList.add('hidden');
  document.getElementById('quizGame').classList.remove('hidden');
  document.getElementById('qTotal').textContent = pool.length;

  renderQuestion();
}

function renderQuestion() {
  const q = quizState.questions[quizState.current];
  document.getElementById('qNum').textContent = quizState.current + 1;
  document.getElementById('liveScore').textContent = quizState.score;

  const diffMap = { easy: 'Fácil', medium: 'Media', hard: 'Difícil' };
  const diffEl = document.getElementById('qDiff');
  diffEl.textContent = diffMap[q.difficulty];
  diffEl.className = 'diff-badge diff-' + q.difficulty;
  document.getElementById('qChapter').textContent = q.chapterName;

  const qText = document.getElementById('questionText');
  qText.textContent = '';
  qText.innerHTML = q.q;

  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = opt;
    btn.onclick = () => selectAnswer(i);
    grid.appendChild(btn);
  });

  document.getElementById('feedback').className = 'feedback hidden';
  document.getElementById('nextBtn').classList.add('hidden');

  // Timer
  clearInterval(quizState.timerInterval);
  quizState.timeLeft = 20;
  updateTimerBar(20, 20);
  quizState.timerInterval = setInterval(() => {
    quizState.timeLeft--;
    updateTimerBar(quizState.timeLeft, 20);
    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timerInterval);
      selectAnswer(-1); // time out
    }
  }, 1000);

  if (window.MathJax) MathJax.typesetPromise([document.getElementById('questionCard')]);
}

function updateTimerBar(left, total) {
  const bar = document.getElementById('timerBar');
  if (!bar) return;
  const pct = (left / total) * 100;
  bar.style.width = pct + '%';
  bar.style.background = pct > 50
    ? 'linear-gradient(90deg, var(--success), var(--secondary))'
    : pct > 25
      ? 'linear-gradient(90deg, var(--secondary), var(--secondary))'
      : 'linear-gradient(90deg, var(--danger), var(--danger))';
}

function selectAnswer(idx) {
  clearInterval(quizState.timerInterval);
  const q = quizState.questions[quizState.current];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);

  const isCorrect = idx === q.correct;
  const feedback = document.getElementById('feedback');

  if (isCorrect) {
    if (idx >= 0) btns[idx].classList.add('correct');
    const pts = calcPoints(q.difficulty, quizState.timeLeft);
    quizState.score += pts;
    quizState.correct++;
    quizState.streak++;
    quizState.answeredCorrectly.push(true);
    document.getElementById('liveScore').textContent = quizState.score;
    feedback.innerHTML = `✅ <strong>¡Correcto!</strong> +${pts} pts  — ${q.explanation}`;
    feedback.className = 'feedback correct-fb';
    showXPPopup('+' + pts + ' pts');
  } else {
    if (idx >= 0) btns[idx].classList.add('wrong');
    btns[q.correct].classList.add('correct');
    quizState.wrong++;
    quizState.streak = 0;
    quizState.answeredCorrectly.push(false);
    feedback.innerHTML = idx === -1
      ? `⏰ <strong>¡Tiempo!</strong> La respuesta correcta era: <em>${q.options[q.correct]}</em>. ${q.explanation}`
      : `❌ <strong>Incorrecto.</strong> La respuesta correcta era: <em>${q.options[q.correct]}</em>. ${q.explanation}`;
    feedback.className = 'feedback wrong-fb';
  }

  if (window.MathJax) MathJax.typesetPromise([feedback]);
  document.getElementById('nextBtn').classList.remove('hidden');
}

function calcPoints(difficulty, timeLeft) {
  const base = { easy: 10, medium: 20, hard: 35 }[difficulty] || 10;
  const bonus = Math.max(0, Math.floor(timeLeft / 4));
  return base + bonus;
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current < quizState.questions.length) {
    renderQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  clearInterval(quizState.timerInterval);
  const elapsed = Math.round((Date.now() - quizState.startTime) / 1000);
  const total = quizState.questions.length;
  const pct = Math.round(quizState.correct / total * 100);

  // Update global state
  STATE.totalPoints += quizState.score;
  STATE.totalCorrect += quizState.correct;
  STATE.totalAnswered += total;
  STATE.streak = Math.max(STATE.streak, quizState.streak);
  STATE.quizzesCompleted++;
  STATE.lastQuizPerfect = (pct === 100);
  STATE.sessions.push({
    date: new Date().toLocaleString('es'),
    points: quizState.score,
    correct: quizState.correct,
    total
  });
  if (STATE.sessions.length > 10) STATE.sessions.shift();

  addXP(quizState.score);
  checkAchievements();
  saveState();
  updateHomeStats();
  updateHeaderStats();

  // UI
  document.getElementById('quizGame').classList.add('hidden');
  document.getElementById('quizResults').classList.remove('hidden');
  document.getElementById('resCorrect').textContent = quizState.correct;
  document.getElementById('resWrong').textContent = quizState.wrong;
  document.getElementById('resTime').textContent = elapsed + 's';
  document.getElementById('resPoints').textContent = quizState.score;

  const emojis = ['😬','😐','🙂','😊','😁','🤩'];
  const ei = Math.min(Math.floor(pct / 20), 5);
  document.getElementById('resultEmoji').textContent = emojis[ei];
  document.getElementById('resultTitle').textContent = pct === 100 ? '¡Perfecto!' : pct >= 80 ? '¡Excelente!' : pct >= 60 ? '¡Buen trabajo!' : '¡Sigue practicando!';
  document.getElementById('resultDesc').textContent = `${pct}% correcto — ${quizState.score} puntos ganados`;

  renderResultsChart();
  buildLeaderboard();
}

function renderResultsChart() {
  const canvas = document.getElementById('resultsChart');
  if (!canvas) return;
  // Destroy previous
  if (canvas._chart) { canvas._chart.destroy(); }
  const labels = quizState.questions.map((q, i) => `P${i + 1}`);
  const data = quizState.answeredCorrectly.map(c => c ? 1 : 0);
  canvas._chart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Resultado',
        data,
        backgroundColor: quizState.answeredCorrectly.map(c => c ? 'rgba(74,222,128,.6)' : 'rgba(252,104,104,.6)'),
        borderRadius: 6
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 1, ticks: { display: false }, grid: { color: '#2e2e50' } },
        x: { ticks: { color: '#8888aa' }, grid: { display: false } }
      }
    }
  });
}

// ── GAMES ──────────────────────────────────────
let gameTimerInterval = null;
let gameTimeLeft = 0;
let gameScore = 0;
let gameMatchSelected = null;

function launchGame(type) {
  const area = document.getElementById('gameArea');
  area.classList.remove('hidden');
  area.scrollIntoView({ behavior: 'smooth', block: 'start' });
  clearInterval(gameTimerInterval);
  gameScore = 0;

  switch(type) {
    case 'matchDerivatives': renderMatchGame(); break;
    case 'fillBlanks': renderFillBlanksGame(); break;
    case 'limitRush': renderLimitRushGame(); break;
    case 'trueFalse': renderTrueFalseGame(); break;
    case 'ruleSort': renderRuleSortGame(); break;
    case 'graphIdentify': renderGraphGame(); break;
  }
}

function startGameTimer(seconds, onEnd) {
  gameTimeLeft = seconds;
  updateGameTimer();
  gameTimerInterval = setInterval(() => {
    gameTimeLeft--;
    updateGameTimer();
    if (gameTimeLeft <= 0) {
      clearInterval(gameTimerInterval);
      onEnd && onEnd();
    }
  }, 1000);
}

function updateGameTimer() {
  const el = document.querySelector('.game-timer');
  if (el) el.textContent = gameTimeLeft + 's';
}

function updateGameScore(pts) {
  gameScore += pts;
  const el = document.querySelector('.game-score');
  if (el) el.textContent = '⭐ ' + gameScore;
}

// MATCH DERIVATIVES
function renderMatchGame() {
  const area = document.getElementById('gameArea');
  const pairs = MATCH_DERIVATIVES.sort(() => Math.random() - 0.5).slice(0, 5);
  const funcs = [...pairs].sort(() => Math.random() - 0.5);
  const ders  = [...pairs].sort(() => Math.random() - 0.5);
  gameMatchSelected = null;

  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>🔗 Empareja Derivadas</h3><p style="color:var(--text-soft);font-size:.85rem">Haz clic en una función y luego en su derivada correcta.</p></div>
      <div class="game-timer">60s</div>
      <div class="game-score">⭐ 0</div>
    </div>
    <div class="match-grid">
      <div class="match-col" id="matchLeft">
        ${funcs.map((p, i) => `<div class="match-item" id="mf${i}" data-key="${encodeURIComponent(p.fn)}" data-type="fn" onclick="matchClick(this)">${p.fn}</div>`).join('')}
      </div>
      <div class="match-col" id="matchRight">
        ${ders.map((p, i) => `<div class="match-item" id="md${i}" data-key="${encodeURIComponent(p.fn)}" data-type="der" onclick="matchClick(this)">${p.der}</div>`).join('')}
      </div>
    </div>
    <button class="btn-secondary" style="margin-top:1.5rem" onclick="document.getElementById('gameArea').classList.add('hidden');clearInterval(gameTimerInterval)">✕ Salir</button>`;

  if (window.MathJax) setTimeout(() => MathJax.typesetPromise([area]), 100);

  startGameTimer(60, () => finishMatchGame(pairs.length));
}

function matchClick(el) {
  if (el.classList.contains('matched')) return;
  if (!gameMatchSelected) {
    document.querySelectorAll('.match-item.selected').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    gameMatchSelected = el;
  } else {
    if (el === gameMatchSelected) {
      el.classList.remove('selected');
      gameMatchSelected = null;
      return;
    }
    // Check if one is fn and other is der
    const a = gameMatchSelected, b = el;
    const fnEl = a.dataset.type === 'fn' ? a : (b.dataset.type === 'fn' ? b : null);
    const derEl = a.dataset.type === 'der' ? a : (b.dataset.type === 'der' ? b : null);
    if (!fnEl || !derEl) {
      // Same side click
      document.querySelectorAll('.match-item.selected').forEach(e => e.classList.remove('selected'));
      el.classList.add('selected');
      gameMatchSelected = el;
      return;
    }
    // Simple key match (both store the function name encoded)
    if (fnEl.dataset.key === derEl.dataset.key) {
      fnEl.classList.remove('selected'); derEl.classList.remove('selected');
      fnEl.classList.add('matched'); derEl.classList.add('matched');
      updateGameScore(20);
      showXPPopup('+20');
      const matched = document.querySelectorAll('.match-item.matched').length;
      if (matched >= MATCH_DERIVATIVES.length * 2 - 2) finishMatchGame(5);
    } else {
      fnEl.classList.add('wrong-match'); derEl.classList.add('wrong-match');
      setTimeout(() => {
        fnEl.classList.remove('wrong-match','selected');
        derEl.classList.remove('wrong-match','selected');
      }, 600);
    }
    gameMatchSelected = null;
  }
}

function finishMatchGame(total) {
  clearInterval(gameTimerInterval);
  STATE.totalPoints += gameScore;
  STATE.gamesPlayed++;
  addXP(gameScore);
  checkAchievements();
  saveState();
  showToast(`🎮 Juego terminado! +${gameScore} puntos`);
}

// FILL BLANKS
function renderFillBlanksGame() {
  const area = document.getElementById('gameArea');
  const items = FILL_BLANKS.sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>✏️ Completa la fórmula</h3><p style="color:var(--text-soft);font-size:.85rem">Escribe el término que falta (sin espacios extra).</p></div>
      <div class="game-score">⭐ 0</div>
    </div>
    ${items.map((item, i) => `
      <div class="fill-blanks-row" style="flex-wrap:wrap;margin-bottom:1.25rem;background:var(--bg3);padding:.75rem 1rem;border-radius:10px;border:1px solid var(--border)">
        <span style="font-size:1rem">${item.before}</span>
        <input class="blank-input" id="blank${i}" placeholder="?" />
        <span style="font-size:1rem">${item.after}</span>
        <button class="btn-primary" style="font-size:.8rem;padding:.35rem .85rem" onclick="checkBlank(${i},'${encodeURIComponent(item.blank)}','${encodeURIComponent(item.hint)}')">✓</button>
        <span id="blank-result${i}" style="font-size:.8rem;min-width:80px;margin-left:.25rem"></span>
      </div>`).join('')}
    <button class="btn-secondary" style="margin-top:.5rem" onclick="document.getElementById('gameArea').classList.add('hidden')">✕ Salir</button>`;

  if (window.MathJax) setTimeout(() => MathJax.typesetPromise([area]), 100);
}

function checkBlank(i, encodedAnswer, encodedHint) {
  const input = document.getElementById('blank' + i);
  const result = document.getElementById('blank-result' + i);
  const answer = decodeURIComponent(encodedAnswer);
  // Normalize comparison
  const normalize = s => s.replace(/\s/g,'').replace(/\$/g,'').toLowerCase();
  if (normalize(input.value) === normalize(answer)) {
    input.classList.add('correct');
    result.innerHTML = '✅ ¡Correcto!';
    result.style.color = 'var(--success)';
    updateGameScore(15);
    showXPPopup('+15');
    STATE.totalPoints += 15;
    addXP(15);
    saveState();
  } else {
    input.classList.add('wrong');
    result.innerHTML = `❌ Era: ${answer}`;
    result.style.color = 'var(--danger)';
    if (window.MathJax) MathJax.typesetPromise([result]);
    setTimeout(() => { input.classList.remove('wrong'); }, 800);
  }
}

// LIMIT RUSH
function renderLimitRushGame() {
  const area = document.getElementById('gameArea');
  let idx = 0;
  let score = 0;
  let answered = 0;

  function render() {
    if (idx >= LIMIT_RUSH.length) { endGame(); return; }
    const q = LIMIT_RUSH[idx];
    area.querySelector('#lrQuestion').innerHTML = q.q;
    area.querySelectorAll('.lr-btn').forEach((btn, i) => {
      btn.innerHTML = q.options[i];
      btn.className = 'lr-btn option-btn';
      btn.onclick = () => {
        area.querySelectorAll('.lr-btn').forEach(b => b.disabled = true);
        if (i === q.correct) {
          btn.classList.add('correct');
          score++; updateGameScore(15); showXPPopup('+15');
        } else {
          btn.classList.add('wrong');
          area.querySelectorAll('.lr-btn')[q.correct].classList.add('correct');
        }
        answered++;
        idx++;
        setTimeout(render, 900);
        if (window.MathJax) MathJax.typesetPromise([area]);
      };
      btn.disabled = false;
    });
    if (window.MathJax) MathJax.typesetPromise([area]);
  }

  function endGame() {
    clearInterval(gameTimerInterval);
    STATE.totalPoints += gameScore; STATE.gamesPlayed++;
    addXP(gameScore); checkAchievements(); saveState();
    area.innerHTML += `<div style="text-align:center;margin-top:1.5rem;font-size:1.2rem;font-weight:700;color:var(--success)">🏁 ¡Terminado! Score: ${gameScore}</div>`;
  }

  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>🏃 Límite Rush</h3></div>
      <div class="game-timer">45s</div>
      <div class="game-score">⭐ 0</div>
    </div>
    <div style="background:var(--bg3);border-radius:10px;padding:1.25rem;margin-bottom:1rem">
      <p id="lrQuestion" style="font-size:1.2rem;margin-bottom:1rem;text-align:center"></p>
      <div class="options-grid">
        ${LIMIT_RUSH[0].options.map((o,i) => `<button class="lr-btn option-btn">${o}</button>`).join('')}
      </div>
    </div>
    <button class="btn-secondary" style="margin-top:.5rem" onclick="document.getElementById('gameArea').classList.add('hidden');clearInterval(gameTimerInterval)">✕ Salir</button>`;

  render();
  startGameTimer(45, endGame);
}

// TRUE / FALSE
function renderTrueFalseGame() {
  const area = document.getElementById('gameArea');
  const items = TRUE_FALSE.sort(() => Math.random() - 0.5);
  let idx = 0;

  function render() {
    if (idx >= items.length) { endTF(); return; }
    const item = items[idx];
    area.querySelector('#tfStmt').innerHTML = item.stmt;
    area.querySelectorAll('.tf-btn').forEach(b => { b.className = 'tf-btn'; b.disabled = false; });
    if (window.MathJax) MathJax.typesetPromise([area]);
  }

  function answer(val) {
    const item = items[idx];
    const correct = val === item.answer;
    const trueBtn = area.querySelector('.tf-true');
    const falseBtn = area.querySelector('.tf-false');
    trueBtn.disabled = true; falseBtn.disabled = true;

    if (correct) {
      (val ? trueBtn : falseBtn).classList.add('correct');
      updateGameScore(20); showXPPopup('+20');
    } else {
      (val ? trueBtn : falseBtn).classList.add('wrong');
      (!val ? trueBtn : falseBtn).classList.add('correct');
    }
    area.querySelector('#tfExplain').innerHTML = item.explanation;
    area.querySelector('#tfExplain').style.display = 'block';
    if (window.MathJax) MathJax.typesetPromise([area]);
    idx++;
    setTimeout(() => { area.querySelector('#tfExplain').style.display = 'none'; render(); }, 1400);
  }

  function endTF() {
    clearInterval(gameTimerInterval);
    STATE.totalPoints += gameScore; STATE.gamesPlayed++;
    addXP(gameScore); checkAchievements(); saveState();
    showToast(`⚖️ ¡Juego terminado! +${gameScore} pts`);
  }

  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>⚖️ Verdadero o Falso</h3></div>
      <div class="game-timer">60s</div>
      <div class="game-score">⭐ 0</div>
    </div>
    <div style="background:var(--bg3);border-radius:10px;padding:1.5rem;text-align:center">
      <p id="tfStmt" style="font-size:1.1rem;margin-bottom:1.5rem;min-height:3rem"></p>
      <div class="tf-btns" style="justify-content:center">
        <button class="tf-btn tf-true" onclick="(${answer.toString()})(true)">✅ Verdadero</button>
        <button class="tf-btn tf-false" onclick="(${answer.toString()})(false)">❌ Falso</button>
      </div>
      <p id="tfExplain" style="display:none;margin-top:1rem;color:var(--accent);font-size:.9rem"></p>
    </div>
    <button class="btn-secondary" style="margin-top:1rem" onclick="document.getElementById('gameArea').classList.add('hidden');clearInterval(gameTimerInterval)">✕ Salir</button>`;

  render();
  startGameTimer(60, endTF);
}

// RULE SORT
function renderRuleSortGame() {
  const area = document.getElementById('gameArea');
  const items = RULE_SORT.items.sort(() => Math.random() - 0.5);

  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>🃏 Clasifica la regla</h3><p style="color:var(--text-soft);font-size:.85rem">Arrastra cada expresión a la columna correcta.</p></div>
      <div class="game-score">⭐ 0</div>
    </div>
    <div class="sort-area">
      <div class="sort-col">
        <div class="sort-col-title">Sin clasificar</div>
        <div class="sort-drop-zone" id="sortSource">
          ${items.map((item,i) => `<div class="sort-card" draggable="true" id="sc${i}" data-cat="${item.category}" ondragstart="sortDragStart(event,${i})">${item.expr}</div>`).join('')}
        </div>
      </div>
      ${RULE_SORT.categories.map(cat => `
        <div class="sort-col">
          <div class="sort-col-title">${cat}</div>
          <div class="sort-drop-zone" id="sortZone-${cat}" data-cat="${cat}"
            ondragover="sortDragOver(event)" ondragleave="sortDragLeave(event)" ondrop="sortDrop(event)">
          </div>
        </div>`).join('')}
    </div>
    <button class="btn-primary" style="margin-top:1rem" onclick="checkRuleSort()">✓ Verificar</button>
    <button class="btn-secondary" style="margin-top:1rem;margin-left:.5rem" onclick="document.getElementById('gameArea').classList.add('hidden')">✕ Salir</button>`;

  if (window.MathJax) setTimeout(() => MathJax.typesetPromise([area]), 100);
}

let dragItemId = null;
function sortDragStart(event, id) { dragItemId = id; event.dataTransfer.effectAllowed = 'move'; }
function sortDragOver(event) { event.preventDefault(); event.currentTarget.classList.add('drag-over'); }
function sortDragLeave(event) { event.currentTarget.classList.remove('drag-over'); }
function sortDrop(event) {
  event.preventDefault();
  event.currentTarget.classList.remove('drag-over');
  if (dragItemId === null) return;
  const card = document.getElementById('sc' + dragItemId);
  if (card) event.currentTarget.appendChild(card);
  dragItemId = null;
}
function checkRuleSort() {
  let correct = 0;
  RULE_SORT.items.forEach((item, i) => {
    const card = document.getElementById('sc' + i);
    if (!card) return;
    const parent = card.parentElement;
    if (parent && parent.dataset.cat === item.category) {
      card.classList.add('correct'); correct++;
    } else {
      card.classList.add('wrong');
    }
  });
  const pts = correct * 15;
  updateGameScore(pts); showXPPopup('+' + pts);
  STATE.totalPoints += pts; STATE.gamesPlayed++;
  addXP(pts); checkAchievements(); saveState();
  showToast(`✅ ${correct}/${RULE_SORT.items.length} correctas — +${pts} pts`);
}

// GRAPH IDENTIFY (simplified: describe the function)
function renderGraphGame() {
  const funcs = [
    { label:'$f(x)=x^2$', desc:'Parábola, simétrica al eje y, vértice en el origen.' },
    { label:'$f(x)=\\sin x$', desc:'Función periódica oscilante, periodo $2\\pi$.' },
    { label:'$f(x)=e^x$', desc:'Exponencial creciente, nunca cruza el eje x.' },
    { label:'$f(x)=\\ln x$', desc:'Logaritmo, definida para x > 0, asíntota vertical en x = 0.' },
    { label:'$f(x)=1/x$', desc:'Hipérbola, asíntotas en x=0 y y=0.' }
  ];
  const items = funcs.sort(() => Math.random() - 0.5);
  let idx = 0;

  const area = document.getElementById('gameArea');
  area.innerHTML = `
    <div class="game-area-header">
      <div><h3>📈 Identifica la función</h3><p style="color:var(--text-soft);font-size:.85rem">Lee la descripción e identifica la función.</p></div>
      <div class="game-score">⭐ 0</div>
    </div>
    <div id="graphQ" style="background:var(--bg3);border-radius:10px;padding:1.5rem;text-align:center"></div>
    <button class="btn-secondary" style="margin-top:1rem" onclick="document.getElementById('gameArea').classList.add('hidden')">✕ Salir</button>`;

  function renderGQ() {
    if (idx >= items.length) {
      area.querySelector('#graphQ').innerHTML = `<div style="font-size:1.3rem;color:var(--success);font-weight:700">🏁 ¡Completado! Score final: ${gameScore}</div>`;
      STATE.gamesPlayed++; addXP(gameScore); checkAchievements(); saveState();
      return;
    }
    const item = items[idx];
    // Build options (this one + 3 random others)
    const wrong = funcs.filter(f => f.label !== item.label).sort(() => Math.random() - 0.5).slice(0,3);
    const options = [item, ...wrong].sort(() => Math.random() - 0.5);
    const qDiv = area.querySelector('#graphQ');
    qDiv.innerHTML = `
      <p style="font-size:.9rem;color:var(--text-soft);margin-bottom:.5rem">Descripción:</p>
      <p style="font-size:1.05rem;margin-bottom:1.25rem">${item.desc}</p>
      <div class="options-grid">
        ${options.map((opt, i) => `<button class="option-btn" onclick="graphAnswer(this, '${opt.label}','${item.label}')">${opt.label}</button>`).join('')}
      </div>`;
    if (window.MathJax) MathJax.typesetPromise([qDiv]);
  }

  window.graphAnswer = (btn, chosen, correct) => {
    const allBtns = area.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);
    allBtns.forEach(b => { if (b.innerHTML === correct) b.classList.add('correct'); });
    if (chosen !== correct) {
      btn.classList.add('wrong');
    } else {
      updateGameScore(20); showXPPopup('+20');
    }
    idx++;
    setTimeout(renderGQ, 1200);
  };

  renderGQ();
}

// ── ACHIEVEMENTS ───────────────────────────────
function checkAchievements() {
  let newUnlocked = false;
  ACHIEVEMENTS.forEach(a => {
    if (!STATE.unlockedAchievements.includes(a.id) && a.unlock(STATE)) {
      STATE.unlockedAchievements.push(a.id);
      newUnlocked = true;
      showToast(`${a.icon} ¡Logro desbloqueado: ${a.name}!`);
    }
  });
  if (newUnlocked) {
    buildAchievements();
    buildAchievementsHome();
    saveState();
  }
}

function buildAchievements() {
  const list = document.getElementById('achievementsList');
  if (!list) return;
  list.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const unlocked = STATE.unlockedAchievements.includes(a.id);
    const div = document.createElement('div');
    div.className = `achievement-badge ${unlocked ? 'unlocked' : 'locked'}`;
    div.innerHTML = `<span>${a.icon}</span><div><strong>${a.name}</strong><p style="font-size:.75rem;margin-top:.15rem;color:var(--text-soft)">${a.desc}</p></div>`;
    list.appendChild(div);
  });
}

function buildAchievementsHome() {
  const row = document.getElementById('achievementsRow');
  if (!row) return;
  row.innerHTML = '';
  const unlocked = ACHIEVEMENTS.filter(a => STATE.unlockedAchievements.includes(a.id)).slice(0, 6);
  if (unlocked.length === 0) {
    row.innerHTML = `<div class="achievement-badge locked" data-tooltip="Responde preguntas para desbloquear logros"><span>🔒</span><span>Sin logros aún</span></div>`;
    return;
  }
  unlocked.forEach(a => {
    const div = document.createElement('div');
    div.className = 'achievement-badge unlocked';
    div.setAttribute('data-tooltip', a.desc);
    div.innerHTML = `<span>${a.icon}</span><span>${a.name}</span>`;
    row.appendChild(div);
  });
}

// ── LEADERBOARD ────────────────────────────────
function buildLeaderboard() {
  const tbody = document.getElementById('lbBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const sessions = [...STATE.sessions].reverse().slice(0,10);
  if (sessions.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="color:var(--text-soft);text-align:center;padding:1rem">Sin sesiones aún</td></tr>`;
    return;
  }
  sessions.forEach((s, i) => {
    const pct = s.total ? Math.round(s.correct / s.total * 100) : 0;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${medals[i] || (i+1)}</td><td>${s.date}</td><td><strong>${s.points}</strong> pts</td><td>${pct}%</td>`;
    tbody.appendChild(tr);
  });
  updateLibraryXP();
}

const medals = ['🥇','🥈','🥉'];

// ── STREAK CALENDAR ────────────────────────────
function registerTodayStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (!STATE.dailyStreakDays.includes(today)) {
    STATE.dailyStreakDays.push(today);
    saveState();
  }
  buildStreakCalendar();
}

function buildStreakCalendar() {
  const wrap = document.getElementById('streakWeek');
  if (!wrap) return;
  wrap.innerHTML = '';
  const days = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const dayLetters = ['D','L','M','X','J','V','S'];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const isToday = i === 0;
    const active = STATE.dailyStreakDays.includes(iso);
    const div = document.createElement('div');
    div.className = `streak-day ${active ? 'active' : ''} ${isToday ? 'today' : ''}`;
    const label = active ? `✅ ${days[d.getDay()]} ${iso}` : `${days[d.getDay()]} ${iso} — sin actividad`;
    div.setAttribute('data-tooltip', (isToday ? '📅 Hoy — ' : '') + label);
    div.innerHTML = `<span>${dayLetters[d.getDay()]}</span><span>${d.getDate()}</span>`;
    wrap.appendChild(div);
  }
}

// ── DAILY CHALLENGE ────────────────────────────
function setDailyChallenge() {
  const all = QUIZ_QUESTIONS.filter(q => q.difficulty === 'hard');
  if (!all.length) return;
  // Deterministic for the day
  const dayIdx = new Date().getDate() % all.length;
  const q = all[dayIdx];
  const banner = document.getElementById('dailyChallengeText');
  if (banner) banner.textContent = q.q.replace(/\$/g, '');
}

// ── MODAL ──────────────────────────────────────
function showModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modal').classList.remove('hidden');
  if (window.MathJax) MathJax.typesetPromise([document.getElementById('modalContent')]);
}
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── TOAST ──────────────────────────────────────
let toastTimer = null;
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), duration);
}

// ── XP POPUP ──────────────────────────────────
function showXPPopup(text) {
  const el = document.createElement('div');
  el.className = 'xp-popup';
  el.textContent = text;
  el.style.left = (30 + Math.random() * 40) + '%';
  el.style.top = '40%';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 950);
}
