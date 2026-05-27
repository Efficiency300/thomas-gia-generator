(function () {
  const { i18n, names, compareData, words, lettersPool } = window.GIA_DATA;

  // ---------- State ----------
  const state = {
    lang: localStorage.getItem("gia.lang") || "en",
    view: "home",
    testId: null,
    mode: null, // 'practice' | 'test'
    durationSec: 0,
    practiceTotal: 10,
    question: null,
    questionIdx: 0,
    answeredAt: null,
    score: { correct: 0, wrong: 0, answered: 0 },
    timerHandle: null,
    timeLeft: 0,
    revealed: false, // reasoning: statement -> question transition
  };

  const TESTS = [
    {
      id: "reasoning",
      icon: "R",
      nameKey: "tests.reasoning.name",
      descKey: "tests.reasoning.desc",
      instrKey: "instr.reasoning",
      duration: 180,
    },
    {
      id: "perceptual",
      icon: "P",
      nameKey: "tests.perceptual.name",
      descKey: "tests.perceptual.desc",
      instrKey: "instr.perceptual",
      duration: 120,
    },
    {
      id: "number",
      icon: "N",
      nameKey: "tests.number.name",
      descKey: "tests.number.desc",
      instrKey: "instr.number",
      duration: 180,
    },
    {
      id: "word",
      icon: "W",
      nameKey: "tests.word.name",
      descKey: "tests.word.desc",
      instrKey: "instr.word",
      duration: 180,
    },
    {
      id: "spatial",
      icon: "S",
      nameKey: "tests.spatial.name",
      descKey: "tests.spatial.desc",
      instrKey: "instr.spatial",
      duration: 180,
    },
  ];

  // ---------- i18n helper ----------
  function t(key, params) {
    const dict = i18n[state.lang] || i18n.en;
    let str = dict[key];
    if (str === undefined) str = i18n.en[key] || key;
    if (Array.isArray(str)) return str;
    if (params) {
      Object.keys(params).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), params[k]);
      });
    }
    return str;
  }

  // ---------- Utilities ----------
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rand(arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pickTwoDistinct = (arr) => {
    const a = pick(arr);
    let b = pick(arr);
    while (b === a) b = pick(arr);
    return [a, b];
  };

  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
  }

  // ---------- Generators ----------

  // Reasoning
  function genReasoning() {
    const lang = state.lang;
    const [a, b] = pickTwoDistinct(names[lang]);
    const item = pick(compareData[lang]);
    const [compMore, compLess] = item.comp;
    const base = item.base; // may be undefined (e.g. Russian)

    // Available forms — only allow "not as" when we have base adjective forms.
    const forms = base ? ["than", "notAs0", "notAs1"] : ["than"];
    const formChoice = pick(forms);

    let statement;
    let moreSide, lessSide;
    if (formChoice === "than") {
      // "A is heavier than B" → A is more, B is less.
      statement = t("form.than", { a, adj: compMore, b });
      moreSide = a;
      lessSide = b;
    } else if (formChoice === "notAs0") {
      // "A is not as heavy as B" → B is more, A is less.
      statement = t("form.notAs", { a, adj: base[0], b });
      moreSide = b;
      lessSide = a;
    } else {
      // "A is not as light as B" → B is less, A is more.
      statement = t("form.notAs", { a, adj: base[1], b });
      moreSide = a;
      lessSide = b;
    }

    // Question uses the comparative form (always grammatically correct).
    const qAdj = pick([compMore, compLess]);
    const correctName = qAdj === compMore ? moreSide : lessSide;
    const options = shuffle([a, b]);
    const correctIndex = options.indexOf(correctName);

    return {
      type: "reasoning",
      statement,
      question: t("stage.whoIs", { q: qAdj }),
      options,
      correctIndex,
    };
  }

  // Perceptual Speed
  function genPerceptual() {
    const top = [];
    const bottom = [];
    let matches = 0;
    for (let i = 0; i < 4; i++) {
      const letter = pick(lettersPool.split(""));
      top.push(letter);
      // 50% match
      if (Math.random() < 0.5) {
        bottom.push(letter.toLowerCase());
        matches++;
      } else {
        let other = pick(lettersPool.split(""));
        while (other === letter) other = pick(lettersPool.split(""));
        bottom.push(other.toLowerCase());
      }
    }
    return {
      type: "perceptual",
      top,
      bottom,
      correctCount: matches,
    };
  }

  // Number Speed & Accuracy
  function genNumber() {
    // Generate three distinct positive integers where the highest and lowest
    // have different distances to the middle one.
    let nums;
    while (true) {
      const mid = 4 + rand(15); // 4..18
      const lowDelta = 1 + rand(mid - 1); // 1..mid-1
      const highDelta = 1 + rand(15);
      if (lowDelta === highDelta) continue;
      const low = mid - lowDelta;
      const high = mid + highDelta;
      if (low < 1) continue;
      nums = [low, mid, high]; // sorted; we'll shuffle for display
      const distLow = mid - low;
      const distHigh = high - mid;
      if (distLow === distHigh) continue;
      // furthest answer:
      const farValue = distHigh > distLow ? high : low;
      const display = shuffle(nums);
      const correctIndex = display.indexOf(farValue);
      return {
        type: "number",
        numbers: display,
        correctIndex,
      };
    }
  }

  // Word Meaning
  function genWord() {
    const triples = words[state.lang];
    const triple = pick(triples); // [w1, w2, odd]
    const display = shuffle(triple);
    const correctIndex = display.indexOf(triple[2]);
    return {
      type: "word",
      words: display,
      correctIndex,
    };
  }

  // Spatial Visualisation
  function genSpatial() {
    const symbols = ["R", "Я"]; // R + mirrored R
    const rotations = [0, 90, 180, 270];
    const boxes = [];
    let matches = 0;
    for (let i = 0; i < 2; i++) {
      const isMatch = Math.random() < 0.5;
      const topSym = pick(symbols);
      const bottomSym = isMatch ? topSym : topSym === "R" ? "Я" : "R";
      boxes.push({
        top: { symbol: topSym, rotation: pick(rotations) },
        bottom: { symbol: bottomSym, rotation: pick(rotations) },
        match: isMatch,
      });
      if (isMatch) matches++;
    }
    return {
      type: "spatial",
      boxes,
      correctCount: matches,
    };
  }

  function generate(testId) {
    switch (testId) {
      case "reasoning": return genReasoning();
      case "perceptual": return genPerceptual();
      case "number": return genNumber();
      case "word": return genWord();
      case "spatial": return genSpatial();
    }
  }

  // ---------- Rendering ----------
  const view = document.getElementById("view");

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("gia.lang", lang);
    document.querySelectorAll("#langToggle button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    applyStaticI18n();
    render();
  }

  function render() {
    if (state.view === "home") return renderHome();
    if (state.view === "instructions") return renderInstructions();
    if (state.view === "practice" || state.view === "test") return renderQuestion();
    if (state.view === "results") return renderResults();
  }

  function renderHome() {
    stopTimer();
    const html = `
      <section class="hero">
        <h1>${t("home.title")}</h1>
        <p>${t("home.subtitle")}</p>
      </section>
      <div class="section-title">${t("home.allTests")}</div>
      <div class="tests-grid">
        ${TESTS.map(
          (test) => `
          <div class="test-card" data-test="${test.id}">
            <div class="icon">${test.icon}</div>
            <h3>${t(test.nameKey)}</h3>
            <p>${t(test.descKey)}</p>
            <div class="meta">
              <span>${t("tests.meta.duration", { n: Math.round(test.duration / 60) })}</span>
              <span>${t("tests.meta.practice")}</span>
              <span>${t("tests.meta.test")}</span>
            </div>
          </div>
        `
        ).join("")}
      </div>
    `;
    view.innerHTML = html;
    view.querySelectorAll(".test-card").forEach((el) => {
      el.addEventListener("click", () => {
        state.testId = el.dataset.test;
        state.view = "instructions";
        render();
      });
    });
  }

  function renderInstructions() {
    stopTimer();
    const test = TESTS.find((x) => x.id === state.testId);
    const html = `
      <button class="btn btn-ghost" id="backBtn">← ${t("instructions.back")}</button>
      <div class="card" style="margin-top:14px">
        <h2>${t(test.nameKey)}</h2>
        <p class="lead">${t(test.descKey)}</p>
        <div style="background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:18px;line-height:1.6;color:var(--text)">
          ${t(test.instrKey)}
        </div>

        <div class="controls">
          <label>${t("settings.duration")}:
            <input type="number" id="dur" min="30" max="600" step="10" value="${test.duration}" />
          </label>
          <label>${t("settings.practiceQuestions")}:
            <input type="number" id="pq" min="3" max="50" step="1" value="10" />
          </label>
        </div>

        <div class="row" style="margin-top:18px">
          <button class="btn btn-accent" id="startPracticeBtn">${t("instructions.startPractice")}</button>
          <button class="btn btn-primary" id="startTestBtn">${t("instructions.startTest")}</button>
        </div>
      </div>
    `;
    view.innerHTML = html;
    document.getElementById("backBtn").addEventListener("click", () => {
      state.view = "home";
      render();
    });
    document.getElementById("startPracticeBtn").addEventListener("click", () => {
      state.mode = "practice";
      state.practiceTotal = Math.max(3, parseInt(document.getElementById("pq").value || "10", 10));
      startSession();
    });
    document.getElementById("startTestBtn").addEventListener("click", () => {
      state.mode = "test";
      state.durationSec = Math.max(30, parseInt(document.getElementById("dur").value || String(test.duration), 10));
      startSession();
    });
  }

  function startSession() {
    state.score = { correct: 0, wrong: 0, answered: 0 };
    state.questionIdx = 0;
    state.revealed = false;
    state.question = generate(state.testId);
    state.view = state.mode === "practice" ? "practice" : "test";
    if (state.mode === "test") {
      state.timeLeft = state.durationSec;
      startTimer();
    }
    render();
  }

  function startTimer() {
    stopTimer();
    state.timerHandle = setInterval(() => {
      state.timeLeft -= 1;
      const timerEl = document.getElementById("timerPill");
      if (timerEl) timerEl.textContent = fmtTime(Math.max(0, state.timeLeft));
      const barEl = document.getElementById("timeBar");
      if (barEl) {
        const pct = Math.max(0, (state.timeLeft / state.durationSec) * 100);
        barEl.style.width = pct + "%";
      }
      if (state.timeLeft <= 0) {
        stopTimer();
        finishSession();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerHandle) clearInterval(state.timerHandle);
    state.timerHandle = null;
  }

  function renderQuestion() {
    const test = TESTS.find((x) => x.id === state.testId);
    const isPractice = state.mode === "practice";
    const headerLeft = isPractice
      ? `<span class="mode-chip">${t("common.practice")}</span>
         <span class="pill">${t("common.question", { n: state.questionIdx + 1, total: state.practiceTotal })}</span>`
      : `<span class="mode-chip test">${t("common.test")}</span>
         <span class="pill score">✓ ${state.score.correct}</span>`;

    const headerRight = isPractice
      ? `<span class="pill score">✓ ${state.score.correct}</span>
         <span class="pill">✗ ${state.score.wrong}</span>`
      : `<span class="pill timer" id="timerPill">${fmtTime(state.timeLeft)}</span>`;

    const progressPct = isPractice
      ? Math.round((state.questionIdx / state.practiceTotal) * 100)
      : Math.round(((state.durationSec - state.timeLeft) / state.durationSec) * 100);

    const barId = isPractice ? "" : 'id="timeBar"';
    const barWidth = isPractice ? progressPct : 100 - progressPct;

    const html = `
      <button class="btn btn-ghost" id="abortBtn">← ${t("instructions.back")}</button>
      <div class="test-bar" style="margin-top:12px">
        <div class="left">${headerLeft}</div>
        <div class="progress"><div class="bar" ${barId} style="width:${isPractice ? progressPct + "%" : barWidth + "%"}"></div></div>
        <div class="right">${headerRight}</div>
      </div>
      <div class="stage" id="stage">${renderStageInner()}</div>
      <div class="feedback" id="feedback"></div>
    `;
    view.innerHTML = html;
    document.getElementById("abortBtn").addEventListener("click", () => {
      stopTimer();
      state.view = "home";
      render();
    });
    bindStageEvents();
  }

  function renderStageInner() {
    const q = state.question;
    switch (q.type) {
      case "reasoning":
        if (!state.revealed) {
          return `
            <div class="statement" id="statement" style="cursor:pointer">${q.statement}</div>
            <div class="hint">${t("stage.clickToReveal")}</div>
          `;
        }
        return `
          <div class="statement">${q.question}</div>
          <div class="options">
            ${q.options
              .map(
                (n, i) =>
                  `<button class="option" data-idx="${i}">${n}</button>`
              )
              .join("")}
          </div>
        `;
      case "perceptual":
        return `
          <div class="statement">${t("stage.howManyMatch")}</div>
          <div class="letters-grid">
            ${q.top.map((c) => `<div class="cell">${c}</div>`).join("")}
            ${q.bottom.map((c) => `<div class="cell">${c}</div>`).join("")}
          </div>
          <div class="num-options">
            ${[0, 1, 2, 3, 4]
              .map((i) => `<button class="option" data-idx="${i}">${i}</button>`)
              .join("")}
          </div>
        `;
      case "number":
        return `
          <div class="statement">${t("stage.furthest")}</div>
          <div class="num-row">
            ${q.numbers
              .map(
                (n, i) =>
                  `<button class="option num-tile" data-idx="${i}">${n}</button>`
              )
              .join("")}
          </div>
        `;
      case "word":
        return `
          <div class="statement">${t("stage.oddOneOut")}</div>
          <div class="words-row">
            ${q.words
              .map(
                (w, i) =>
                  `<div class="word-option" data-idx="${i}">${w}</div>`
              )
              .join("")}
          </div>
        `;
      case "spatial":
        return `
          <div class="statement">${t("stage.howManyMatchSpatial")}</div>
          <div class="spatial-row">
            ${q.boxes
              .map(
                (b) => `
              <div class="spatial-box">
                <div class="spatial-symbol" style="transform:rotate(${b.top.rotation}deg)">${b.top.symbol}</div>
                <div class="spatial-symbol" style="transform:rotate(${b.bottom.rotation}deg)">${b.bottom.symbol}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="num-options">
            ${[0, 1, 2]
              .map((i) => `<button class="option" data-idx="${i}">${i}</button>`)
              .join("")}
          </div>
        `;
    }
    return "";
  }

  function bindStageEvents() {
    const q = state.question;
    if (q.type === "reasoning" && !state.revealed) {
      document.getElementById("statement").addEventListener("click", () => {
        state.revealed = true;
        document.getElementById("stage").innerHTML = renderStageInner();
        bindStageEvents();
      });
      return;
    }
    const targets = document.querySelectorAll(
      ".stage .option, .stage .word-option"
    );
    targets.forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.dataset.idx, 10);
        handleAnswer(idx);
      });
    });
  }

  function handleAnswer(idx) {
    const q = state.question;
    let correctIdx;
    if (q.type === "perceptual") correctIdx = q.correctCount;
    else if (q.type === "spatial") correctIdx = q.correctCount;
    else correctIdx = q.correctIndex;

    const isCorrect = idx === correctIdx;
    state.score.answered++;
    if (isCorrect) state.score.correct++;
    else state.score.wrong++;

    // Highlight
    const targets = document.querySelectorAll(
      ".stage .option, .stage .word-option"
    );
    targets.forEach((el) => {
      const i = parseInt(el.dataset.idx, 10);
      if (i === correctIdx) el.classList.add("correct");
      else if (i === idx && !isCorrect) el.classList.add("wrong");
      else el.classList.add("dim");
      el.style.pointerEvents = "none";
    });

    const fb = document.getElementById("feedback");
    if (fb) {
      fb.className = "feedback " + (isCorrect ? "good" : "bad");
      fb.textContent = isCorrect
        ? t("common.feedback.correct")
        : t("common.feedback.wrong");
    }

    const delay = state.mode === "practice" ? (isCorrect ? 600 : 1400) : (isCorrect ? 300 : 700);
    setTimeout(nextQuestion, delay);
  }

  function nextQuestion() {
    state.questionIdx++;
    if (state.mode === "practice" && state.questionIdx >= state.practiceTotal) {
      finishSession();
      return;
    }
    state.revealed = false;
    state.question = generate(state.testId);
    // Re-render only stage to keep timer ticking without flicker
    const stage = document.getElementById("stage");
    const fb = document.getElementById("feedback");
    if (!stage) {
      render();
      return;
    }
    stage.innerHTML = renderStageInner();
    if (fb) { fb.textContent = ""; fb.className = "feedback"; }
    // Update header counters
    const scorePills = document.querySelectorAll(".test-bar .pill.score");
    scorePills.forEach((p) => (p.textContent = "✓ " + state.score.correct));
    if (state.mode === "practice") {
      const barEl = document.querySelector(".test-bar .progress .bar");
      if (barEl) barEl.style.width = Math.round((state.questionIdx / state.practiceTotal) * 100) + "%";
      const counter = document.querySelector(".test-bar .left .pill");
      if (counter) counter.textContent = t("common.question", { n: state.questionIdx + 1, total: state.practiceTotal });
      const wrongPill = document.querySelectorAll(".test-bar .right .pill")[1];
      if (wrongPill) wrongPill.textContent = "✗ " + state.score.wrong;
    }
    bindStageEvents();
  }

  function finishSession() {
    stopTimer();
    state.view = "results";
    render();
  }

  function renderResults() {
    const { correct, wrong, answered } = state.score;
    const accuracy = answered === 0 ? 0 : Math.round((correct / answered) * 100);
    const elapsed = state.mode === "test" ? state.durationSec - state.timeLeft : null;

    const html = `
      <div class="card results">
        <div class="big-score">${correct}</div>
        <div class="sub">${t("results.title")}</div>
        <div class="stat-grid">
          <div class="stat"><div class="val">${correct}</div><div class="lbl">${t("results.correct")}</div></div>
          <div class="stat"><div class="val">${wrong}</div><div class="lbl">${t("results.wrong")}</div></div>
          <div class="stat"><div class="val">${accuracy}%</div><div class="lbl">${t("results.accuracy")}</div></div>
          <div class="stat"><div class="val">${answered}</div><div class="lbl">${t("results.answered")}</div></div>
          ${elapsed !== null ? `<div class="stat"><div class="val">${fmtTime(elapsed)}</div><div class="lbl">${t("results.time")}</div></div>` : ""}
        </div>
        <div class="row" style="justify-content:center">
          <button class="btn btn-primary" id="againBtn">${t("results.again")}</button>
          <button class="btn btn-ghost" id="homeBtn">${t("results.home")}</button>
        </div>
      </div>
    `;
    view.innerHTML = html;
    document.getElementById("againBtn").addEventListener("click", () => {
      startSession();
    });
    document.getElementById("homeBtn").addEventListener("click", () => {
      state.view = "home";
      render();
    });
  }

  // ---------- Init ----------
  document.querySelectorAll("#langToggle button").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  setLang(state.lang);
})();
