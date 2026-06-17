/* ═══════════════════════════════════════════════════
   CGC1W1 Geography Study App
   ═══════════════════════════════════════════════════ */

// ── State ──────────────────────────────────────────
const state = {
  view: 'dashboard',
  unit: null,
  mode: 'study',
  shuffle: false,
  order: [],
  qIndex: 0,
  selected: null,
  answered: false,
  answers: [],
  scores: loadScores(),
  dark: localStorage.getItem('cgc_dark') === 'true'
};

function loadScores() {
  try { return JSON.parse(localStorage.getItem('cgc_scores') || '{}'); }
  catch { return {}; }
}

function saveScores() {
  localStorage.setItem('cgc_scores', JSON.stringify(state.scores));
}

// ── Init ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyDark(state.dark);
  renderDashboard();
  startCountdown();
  wireEvents();
});

// ── Dark Mode ───────────────────────────────────────
function applyDark(on) {
  document.documentElement.setAttribute('data-theme', on ? 'dark' : 'light');
  document.getElementById('darkIcon').textContent = on ? '☀️' : '🌙';
}

document.getElementById('darkToggle').addEventListener('click', () => {
  state.dark = !state.dark;
  localStorage.setItem('cgc_dark', state.dark);
  applyDark(state.dark);
});

// ── Countdown ───────────────────────────────────────
function startCountdown() {
  function tick() {
    const now = new Date();
    const target = QUIZ_DATA.examDate;
    const diff = target - now;

    const elH = document.getElementById('cd-h');
    const elM = document.getElementById('cd-m');
    const elS = document.getElementById('cd-s');
    const cdEl = document.getElementById('countdown');

    if (diff <= 0) {
      if (elH) elH.textContent = '00';
      if (elM) elM.textContent = '00';
      if (elS) elS.textContent = '00';
      if (cdEl) {
        cdEl.innerHTML = '<div style="color:#fff;font-size:16px;font-weight:800;text-align:center">🎉 Exam time! Good luck!</div>';
      }
      return;
    }

    const totalH = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const fmt = n => String(n).padStart(2, '0');
    if (elH) elH.textContent = fmt(totalH);
    if (elM) elM.textContent = fmt(mins);
    if (elS) elS.textContent = fmt(secs);

    setTimeout(tick, 1000);
  }
  tick();
}

// ── View Switching ──────────────────────────────────
function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + id).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const matchNav = document.querySelector(`.nav-btn[data-goto="dashboard"]`);
  if (id === 'dashboard' && matchNav) matchNav.classList.add('active');
  const unitMatch = state.unit ? document.querySelector(`.nav-btn[data-goto="unit-${state.unit.id}"]`) : null;
  if ((id === 'unit' || id === 'quiz' || id === 'results') && unitMatch) unitMatch.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  state.view = id;
}

// ── Wire Global Events ──────────────────────────────
function wireEvents() {
  // Nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const goto = btn.dataset.goto;
      if (goto === 'dashboard') {
        renderDashboard();
        showView('dashboard');
      } else if (goto && goto.startsWith('unit-')) {
        const id = parseInt(goto.split('-')[1]);
        const unit = QUIZ_DATA.units.find(u => u.id === id);
        if (unit) openUnit(unit);
      }
    });
  });

  // Back from unit
  document.getElementById('back-from-unit').addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });

  // Mode pills
  document.getElementById('mode-pills').addEventListener('click', e => {
    const btn = e.target.closest('.pill');
    if (!btn || !btn.dataset.mode) return;
    document.querySelectorAll('#mode-pills .pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    state.mode = btn.dataset.mode;
    document.getElementById('mode-hint').textContent =
      state.mode === 'study'
        ? 'Unlimited attempts. Instant feedback after each answer.'
        : 'Answers hidden until submitted. Simulates real exam conditions.';
  });

  // Order pills
  document.getElementById('order-pills').addEventListener('click', e => {
    const btn = e.target.closest('.pill');
    if (!btn || btn.dataset.shuffle === undefined) return;
    document.querySelectorAll('#order-pills .pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    state.shuffle = btn.dataset.shuffle === 'true';
  });

  // Start quiz
  document.getElementById('start-btn').addEventListener('click', startQuiz);

  // Quit quiz
  document.getElementById('quit-btn').addEventListener('click', () => {
    if (confirm('Quit this quiz? Your progress for this attempt will be lost.')) {
      openUnit(state.unit);
      showView('unit');
    }
  });

  // Submit
  document.getElementById('submit-btn').addEventListener('click', submitAnswer);

  // Prev
  document.getElementById('prev-btn').addEventListener('click', () => {
    if (state.qIndex > 0) {
      state.qIndex--;
      renderQuestion();
    }
  });

  // Next
  document.getElementById('next-btn').addEventListener('click', () => {
    if (state.qIndex < state.order.length - 1) {
      state.qIndex++;
      renderQuestion();
    }
  });

  // Finish
  document.getElementById('finish-btn').addEventListener('click', showResults);

  // Accordion
  document.getElementById('accordion-toggle').addEventListener('click', () => {
    const body = document.getElementById('accordion-body');
    const arrow = document.getElementById('accordion-arrow');
    const toggle = document.getElementById('accordion-toggle');
    const open = body.classList.toggle('open');
    arrow.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
  });

  // Results actions
  document.getElementById('retake-btn').addEventListener('click', startQuiz);
  document.getElementById('results-home-btn').addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });
}

// ── Dashboard ───────────────────────────────────────
function renderDashboard() {
  let totalPts = 0, totalQ = 0, doneCount = 0, pcts = [];

  QUIZ_DATA.units.forEach(u => {
    const s = state.scores[u.id];
    if (s) {
      totalPts += s.score;
      totalQ += s.total;
      doneCount++;
      pcts.push(Math.round((s.score / s.total) * 100));
    }
  });

  const maxPts = QUIZ_DATA.units.reduce((a, u) => a + u.questions.length, 0);
  const overallPct = maxPts > 0 ? Math.round((totalPts / maxPts) * 100) : 0;
  const avgScore = pcts.length > 0 ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) + '%' : '—';

  document.getElementById('stat-pts').textContent = totalPts;
  document.getElementById('stat-avg').textContent = avgScore;
  document.getElementById('stat-done').textContent = doneCount + '/5';
  document.getElementById('stat-qs').textContent = totalQ + '/50';
  document.getElementById('overall-pct').textContent = overallPct + '%';
  document.getElementById('overall-bar').style.width = overallPct + '%';

  const grid = document.getElementById('units-grid');
  grid.innerHTML = '';

  QUIZ_DATA.units.forEach(u => {
    const s = state.scores[u.id];
    const scorePct = s ? Math.round((s.score / s.total) * 100) : 0;
    const done = !!s;

    const card = document.createElement('div');
    card.className = 'unit-card';
    card.style.setProperty('--unit-color', u.color);
    card.style.setProperty('--unit-light', u.lightColor);

    card.innerHTML = `
      <div class="unit-card-icon">${u.icon}</div>
      <div class="unit-card-info">
        <div class="unit-card-title">Unit ${u.id}: ${u.title}</div>
        <div class="unit-card-desc">${u.description}</div>
        <div class="unit-card-meta">
          <span class="unit-pill">${u.questions.length} questions</span>
          ${done ? `<span class="unit-pill done">✓ Completed</span>` : `<span class="unit-pill">Not started</span>`}
        </div>
        <div class="unit-mini-bar" style="margin-top:8px">
          <div class="unit-mini-fill" style="width:${scorePct}%"></div>
        </div>
      </div>
      <div class="unit-card-score">
        ${done
          ? `<div class="unit-score-big">${s.score}/${s.total}</div><div class="unit-score-label">Best Score</div>`
          : `<div class="unit-score-big" style="color:var(--text-3)">—</div><div class="unit-score-label">No score yet</div>`
        }
      </div>
      <div class="unit-card-arrow">›</div>
    `;

    card.addEventListener('click', () => openUnit(u));
    grid.appendChild(card);
  });
}

// ── Unit Detail ─────────────────────────────────────
function openUnit(unit) {
  state.unit = unit;

  // Reset pills
  document.querySelectorAll('#mode-pills .pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  document.querySelectorAll('#order-pills .pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  state.mode = 'study';
  state.shuffle = false;
  document.getElementById('mode-hint').textContent = 'Unlimited attempts. Instant feedback after each answer.';

  // Close accordion
  document.getElementById('accordion-body').classList.remove('open');
  document.getElementById('accordion-arrow').classList.remove('open');
  document.getElementById('accordion-toggle').classList.remove('open');

  // Hero
  const hero = document.getElementById('unit-hero');
  hero.style.background = `linear-gradient(135deg, ${unit.color} 0%, ${adjustColor(unit.color, -30)} 100%)`;
  hero.innerHTML = `
    <div class="unit-hero-icon">${unit.icon}</div>
    <div>
      <div class="unit-hero-title">Unit ${unit.id}: ${unit.title}</div>
      <div class="unit-hero-desc">${unit.description} &bull; ${unit.questions.length} questions</div>
    </div>
  `;

  // Best score
  const scoreEl = document.getElementById('unit-best-score');
  const s = state.scores[unit.id];
  if (s) {
    const pct = Math.round((s.score / s.total) * 100);
    scoreEl.style.display = 'flex';
    scoreEl.innerHTML = `<span>🏆</span> Best score: ${s.score}/${s.total} (${pct}%)`;
  } else {
    scoreEl.style.display = 'none';
  }

  // Key concepts
  const conceptsEl = document.getElementById('concepts-content');
  conceptsEl.innerHTML = unit.keyConcepts.map(kc => `
    <div class="concept-block">
      <div class="concept-title">${kc.title}</div>
      <ul class="concept-list">
        ${kc.items.map(item => {
            if (item.startsWith('⬥ ')) return `<li class="c-head">${item.slice(2)}</li>`;
            if (item === '---') return `<li class="c-div"></li>`;
            return `<li>${item}</li>`;
          }).join('')}
      </ul>
    </div>
  `).join('');

  showView('unit');
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

// ── Quiz ─────────────────────────────────────────────
function startQuiz() {
  const unit = state.unit;
  if (!unit) return;

  state.order = unit.questions.map((_, i) => i);
  if (state.shuffle) {
    for (let i = state.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
    }
  }

  state.qIndex = 0;
  state.answers = new Array(state.order.length).fill(null);
  state.selected = null;
  state.answered = false;

  document.getElementById('quiz-unit-label').textContent = `Unit ${unit.id}: ${unit.title}`;
  document.getElementById('mode-chip').textContent = state.mode === 'study' ? 'Study' : 'Test';
  document.getElementById('q-of').textContent = state.order.length;
  document.getElementById('q-total-score').textContent = state.order.length;

  showView('quiz');
  renderQuestion();
}

function renderQuestion() {
  const unit = state.unit;
  const qIdx = state.order[state.qIndex];
  const question = unit.questions[qIdx];
  const savedAnswer = state.answers[state.qIndex];
  const alreadyAnswered = savedAnswer !== null;

  // Progress
  const pct = ((state.qIndex) / state.order.length) * 100;
  document.getElementById('quiz-prog-fill').style.width = pct + '%';
  document.getElementById('q-num').textContent = state.qIndex + 1;

  // Score (count correct answers so far — hidden in test mode)
  const score = state.answers.filter((a, i) => {
    if (a === null) return false;
    const realIdx = state.order[i];
    return a === unit.questions[realIdx].correct;
  }).length;
  document.getElementById('q-score').textContent = state.mode === 'test' ? '?' : score;

  // Question image / context
  const imgEl = document.getElementById('q-image');
  if (question.image) {
    imgEl.innerHTML = question.image;
    imgEl.style.display = 'block';
  } else {
    imgEl.innerHTML = '';
    imgEl.style.display = 'none';
  }
  const ctxEl = document.getElementById('q-context');
  if (question.context) {
    ctxEl.textContent = question.context;
    ctxEl.style.display = 'block';
  } else {
    ctxEl.style.display = 'none';
  }

  // Question text
  document.getElementById('q-text').textContent = question.text;

  // Reset pending selection when navigating to an unanswered question
  if (!alreadyAnswered) state.selected = null;

  // Options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  question.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';

    let extraClass = '';
    if (alreadyAnswered) {
      if (state.mode === 'test') {
        // Don't reveal correct/wrong during test mode
        if (i === savedAnswer) extraClass = 'selected';
      } else {
        if (i === question.correct) extraClass = 'correct';
        else if (i === savedAnswer && savedAnswer !== question.correct) extraClass = 'wrong';
      }
      btn.disabled = true;
    } else if (i === state.selected) {
      extraClass = 'selected';
    }
    if (extraClass) btn.classList.add(extraClass);

    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;

    if (!alreadyAnswered) {
      btn.addEventListener('click', () => selectOption(i));
    }
    grid.appendChild(btn);
  });

  // Feedback
  const feedbackEl = document.getElementById('feedback');
  if (alreadyAnswered) {
    feedbackEl.style.display = 'flex';
    if (state.mode === 'test') {
      feedbackEl.className = 'feedback neutral';
      document.getElementById('feedback-icon').textContent = '📝';
      document.getElementById('feedback-status').textContent = 'Answer recorded';
      document.getElementById('feedback-expl').textContent = 'Results and explanations will be revealed at the end.';
    } else {
      const correct = savedAnswer === question.correct;
      feedbackEl.className = 'feedback ' + (correct ? 'correct' : 'wrong');
      document.getElementById('feedback-icon').textContent = correct ? '✅' : '❌';
      document.getElementById('feedback-status').textContent = correct ? 'Correct!' : 'Incorrect';
      document.getElementById('feedback-expl').textContent = question.explanation;
    }
  } else {
    feedbackEl.style.display = 'none';
  }

  // Nav buttons
  const isLast = state.qIndex === state.order.length - 1;
  const submitBtn = document.getElementById('submit-btn');
  const nextBtn = document.getElementById('next-btn');
  const finishBtn = document.getElementById('finish-btn');
  const prevBtn = document.getElementById('prev-btn');

  prevBtn.disabled = state.qIndex === 0;

  if (alreadyAnswered) {
    submitBtn.style.display = 'none';
    if (isLast) {
      nextBtn.style.display = 'none';
      finishBtn.style.display = 'block';
    } else {
      nextBtn.style.display = 'block';
      nextBtn.className = 'qnav-btn next-btn';
      finishBtn.style.display = 'none';
    }
  } else {
    submitBtn.style.display = 'block';
    submitBtn.disabled = state.selected === null;
    nextBtn.style.display = 'none';
    finishBtn.style.display = 'none';
  }

  // Animate card
  const card = document.getElementById('quiz-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'cardIn 0.25s ease';
}

function selectOption(idx) {
  state.selected = idx;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === idx);
  });
  document.getElementById('submit-btn').disabled = false;
}

function submitAnswer() {
  if (state.selected === null) return;

  const qIdx = state.order[state.qIndex];
  const question = state.unit.questions[qIdx];
  state.answers[state.qIndex] = state.selected;
  state.answered = true;

  // Save best score
  const score = state.answers.filter((a, i) => {
    if (a === null) return false;
    const realIdx = state.order[i];
    return a === state.unit.questions[realIdx].correct;
  }).length;

  renderQuestion();
}

function showResults() {
  const unit = state.unit;
  let correct = 0;
  const total = state.order.length;

  state.answers.forEach((ans, i) => {
    if (ans === null) return;
    const realIdx = state.order[i];
    if (ans === unit.questions[realIdx].correct) correct++;
  });

  // Save best score
  const existing = state.scores[unit.id];
  if (!existing || correct > existing.score) {
    state.scores[unit.id] = { score: correct, total };
    saveScores();
  }

  const pct = Math.round((correct / total) * 100);
  const msg = pct >= 90 ? '🏆 Outstanding!' : pct >= 75 ? '🎉 Great work!' : pct >= 60 ? '👍 Good effort!' : '📚 Keep studying!';

  // Hero
  const hero = document.getElementById('results-hero');
  hero.style.background = `linear-gradient(135deg, ${unit.color} 0%, ${adjustColor(unit.color, -30)} 100%)`;
  hero.innerHTML = `
    <div class="results-score-big">${correct}</div>
    <div class="results-out-of">out of ${total} correct</div>
    <div class="results-pct">${pct}%</div>
    <div class="results-msg">${msg}</div>
  `;

  // List
  const list = document.getElementById('results-list');
  list.innerHTML = '';

  state.order.forEach((qIdx, i) => {
    const q = unit.questions[qIdx];
    const ans = state.answers[i];
    if (ans === null) return;
    const isCorrect = ans === q.correct;
    const letters = ['A', 'B', 'C', 'D'];

    const item = document.createElement('div');
    item.className = 'result-item';
    item.innerHTML = `
      <div class="result-item-icon">${isCorrect ? '✅' : '❌'}</div>
      <div class="result-item-body">
        <div class="result-item-q">Q${i + 1}. ${q.text}</div>
        <div class="result-item-answer">
          Your answer: <strong class="${isCorrect ? 'result-item-correct' : 'result-item-wrong'}">${letters[ans]}. ${q.options[ans]}</strong>
        </div>
        ${!isCorrect ? `<div class="result-item-answer">Correct answer: <strong class="result-item-correct">${letters[q.correct]}. ${q.options[q.correct]}</strong></div>` : ''}
        <div class="result-item-answer" style="margin-top:6px;font-style:italic;color:var(--text-3)">${q.explanation}</div>
      </div>
    `;
    list.appendChild(item);
  });

  showView('results');
}

// ── Print Key Concepts ──────────────────────────────
function printConcepts() {
  if (!state.unit) return;

  const printArea = document.getElementById('print-area');
  const printContent = document.getElementById('print-content');

  printContent.innerHTML = state.unit.keyConcepts.map(kc => `
    <div style="margin-bottom:20px">
      <h3 style="font-size:14pt;border-bottom:1px solid #333;padding-bottom:4px;margin-bottom:8px">${kc.title}</h3>
      <ul style="margin:0;padding-left:20px">
        ${kc.items.map(item => `<li style="margin-bottom:6px;font-size:11pt">${item}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  printArea.style.display = 'block';
  window.print();
  printArea.style.display = 'none';
}
