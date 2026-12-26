(() => {
  "use strict";

  const DATA = window.BABY_DATA;
  const STORAGE_KEY = "baby_learning_v1";
  const $ = (id) => document.getElementById(id);
  const els = {
    home: $("homeView"), learning: $("learningView"), letters: $("lettersView"), stars: $("starCount"), sound: $("soundButton"),
    flowers: $("flowerCount"), stickers: $("stickerCount"), flowerSlots: $("flowerSlots"), difficultyTabs: $("difficultyTabs"), levelHint: $("levelHint"), learningTitle: $("learningTitle"), learningEyebrow: $("learningEyebrow"),
    categories: $("categoryTabs"), cardMode: $("cardMode"), gameMode: $("gameMode"), gameEyebrow: $("gameEyebrow"), gameTitle: $("gameTitle"), quizPrompt: $("quizPrompt"),
    quizEmoji: $("quizEmoji"), quizQuestion: $("quizQuestion"), hearLabel: $("hearLabel"), streakBadge: $("streakBadge"), card: $("learningCard"), cardEmoji: $("cardEmoji"), cardMain: $("cardMain"),
    cardSub: $("cardSub"), cardWord: $("cardWord"), cardSentence: $("cardSentence"), cardPosition: $("cardPosition"), gameProgress: $("gameProgress"), choices: $("gameChoices"),
    hear: $("hearTarget"), letterCard: $("letterCard"), letterPair: $("letterPair"), letterEmoji: $("letterEmoji"), letterWord: $("letterWord"), letterPosition: $("letterPosition"),
    letterGrid: $("letterGrid"), parent: $("parentDialog"), round: $("roundDialog"), roundSummary: $("roundSummary"), rewardIcon: $("rewardIcon"), toast: $("toast")
  };

  const CATEGORIES = {
    hanzi: [["nature", "🌞 自然"], ["animals", "🐰 动物"], ["body", "✋ 身体"], ["family", "🏠 家庭"], ["numbers", "🔢 数字"], ["actions", "🏃 动作"], ["food", "🍚 食物"], ["opposites", "↔️ 对比"]],
    english: [["animals", "🐾 动物"], ["fruits", "🍎 食物"], ["colors", "🎨 颜色形状"], ["body", "✋ 身体"], ["toys", "🧸 玩具"], ["vehicles", "🚗 交通"]]
  };

  const LEVELS = [
    ["seed", "🌱 萌芽", "常见内容，看图学习"],
    ["grow", "🌿 成长", "生活进阶，练习词语"],
    ["explore", "🌳 探索", "丰富表达，接受小挑战"]
  ];

  const state = { view: "home", kind: "hanzi", category: "nature", cardIndex: 0, mode: "learn", letterIndex: 0, game: null, levels: { hanzi: "seed", english: "seed" }, ...loadSaved() };
  let audioContext = null;
  let toastTimer = null;

  function loadSaved() {
    const fallback = { stars: 0, flowers: 0, stickers: 0, seen: { hanzi: [], english: [], letters: [] }, muted: false, levels: { hanzi: "seed", english: "seed" } };
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!value || typeof value !== "object") return fallback;
      const seen = {};
      for (const kind of ["hanzi", "english", "letters"]) seen[kind] = Array.isArray(value.seen?.[kind]) ? value.seen[kind].filter((item) => typeof item === "string").slice(0, 400) : [];
      const levels = {};
      for (const kind of ["hanzi", "english"]) levels[kind] = LEVELS.some(([id]) => id === value.levels?.[kind]) ? value.levels[kind] : "seed";
      return {
        stars: validCount(value.stars), flowers: validCount(value.flowers), stickers: validCount(value.stickers), seen, muted: value.muted === true, levels
      };
    } catch (_) {
      return fallback;
    }
  }

  function validCount(value) {
    return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ stars: state.stars, flowers: state.flowers, stickers: state.stickers, seen: state.seen, muted: state.muted, levels: state.levels }));
    } catch (_) {}
  }

  function updateHeader() {
    els.stars.textContent = state.stars;
    els.sound.textContent = state.muted ? "🔇" : "🔊";
    els.sound.setAttribute("aria-label", state.muted ? "打开声音" : "关闭声音");
    els.flowers.textContent = state.flowers ? `已经种下 ${state.flowers} 朵小花` : "还没有种花，第一朵等你来";
    els.stickers.textContent = `${state.stickers} 张贴纸`;
    const icons = ["🌷", "🌻", "🌼", "🌸", "🌺"];
    els.flowerSlots.innerHTML = icons.map((icon, index) => `<span>${index < Math.min(state.flowers, 5) ? icon : "🌱"}</span>`).join("");
  }

  function showView(name) {
    state.view = name;
    els.home.hidden = name !== "home";
    els.learning.hidden = name !== "learning";
    els.letters.hidden = name !== "letters";
    if (name === "home") renderHome();
    if (name === "learning") renderLearning();
    if (name === "letters") renderLetters();
    window.scrollTo(0, 0);
  }

  function renderHome() {
    document.title = "宝宝学习乐园 · Baby Learning";
    updateHeader();
  }

  function openModule(kind) {
    state.kind = kind;
    state.mode = "learn";
    state.cardIndex = 0;
    state.game = null;
    if (kind === "letters") {
      showView("letters");
      return;
    }
    state.category = CATEGORIES[kind][0][0];
    showView("learning");
  }

  function currentLevel() {
    return state.levels[state.kind];
  }

  function renderDifficulty() {
    els.difficultyTabs.replaceChildren();
    LEVELS.forEach(([id, label]) => {
      const button = document.createElement("button");
      button.dataset.level = id;
      button.textContent = label;
      button.classList.toggle("active", id === currentLevel());
      button.setAttribute("aria-pressed", id === currentLevel() ? "true" : "false");
      button.addEventListener("click", () => setLevel(id));
      els.difficultyTabs.append(button);
    });
    els.levelHint.textContent = LEVELS.find(([id]) => id === currentLevel())[2];
  }

  function setLevel(level) {
    if (!LEVELS.some(([id]) => id === level) || level === currentLevel()) return;
    state.levels[state.kind] = level;
    state.cardIndex = 0;
    saveProgress();
    if (state.mode === "learn") renderLearning();
    else startGame(state.kind, state.mode);
  }

  function currentItems() {
    return DATA[state.kind].filter((item) => item.category === state.category && item.level === currentLevel());
  }

  function renderLearning() {
    const isHanzi = state.kind === "hanzi";
    document.title = `${isHanzi ? "汉字花园" : "英语卡片"} · 宝宝学习乐园`;
    els.learningTitle.textContent = isHanzi ? "汉字花园" : "英语卡片";
    els.learningEyebrow.textContent = isHanzi ? "LOOK & LISTEN" : "PICK A CARD";
    const labels = { learn: isHanzi ? "认一认" : "点读卡", game: isHanzi ? "听音找字" : "听音找词", quiz: "看图选择" };
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("active", button.dataset.mode === state.mode);
      button.textContent = labels[button.dataset.mode];
    });
    renderDifficulty();
    els.categories.replaceChildren();
    CATEGORIES[state.kind].forEach(([id, label]) => {
      const button = document.createElement("button");
      button.textContent = label;
      button.dataset.category = id;
      button.classList.toggle("active", id === state.category);
      button.setAttribute("aria-pressed", id === state.category ? "true" : "false");
      button.addEventListener("click", () => {
        state.category = id;
        state.cardIndex = 0;
        if (state.mode === "learn") renderLearning();
        else startGame(state.kind, state.mode);
      });
      els.categories.append(button);
    });
    els.cardMode.hidden = state.mode !== "learn";
    els.gameMode.hidden = state.mode === "learn";
    if (state.mode === "learn") renderCard();
    else if (state.game?.target) renderGame();
  }

  function renderCard() {
    const items = currentItems();
    const item = items[state.cardIndex];
    const isHanzi = state.kind === "hanzi";
    els.card.classList.toggle("english", !isHanzi);
    els.card.classList.toggle("long-word", !isHanzi && item.word.length >= 8);
    els.cardEmoji.textContent = item.emoji;
    els.cardMain.textContent = isHanzi ? item.char : item.word;
    els.cardSub.textContent = isHanzi ? item.pinyin : item.zh;
    els.cardWord.textContent = isHanzi ? item.word : "Tap · Listen · Say";
    els.cardSentence.textContent = item.sentence;
    markSeen(isHanzi ? item.char : item.word);
    const levelName = LEVELS.find(([id]) => id === currentLevel())[1];
    els.cardPosition.textContent = `${levelName} · ${state.cardIndex + 1} / ${items.length} · 已经看过 ${state.seen[state.kind].length} 张卡片`;
    els.card.setAttribute("aria-label", isHanzi ? `听汉字 ${item.char}，${item.word}` : `听单词 ${item.word}`);
  }

  function markSeen(value) {
    if (!state.seen[state.kind].includes(value)) {
      state.seen[state.kind].push(value);
      saveProgress();
    }
  }

  function speakCard() {
    const item = currentItems()[state.cardIndex];
    if (state.kind === "hanzi") speak(`${item.char}，${item.word}`, "zh-CN");
    else speak(item.word, "en-US");
  }

  function changeCard(delta) {
    const items = currentItems();
    state.cardIndex = (state.cardIndex + delta + items.length) % items.length;
    renderCard();
    tone(480, .08, 600);
  }

  function startGame(kind, type = "game") {
    state.kind = kind;
    state.mode = type;
    clearTimeout(toastTimer);
    els.toast.classList.remove("show");
    state.game = { round: 0, streak: 0, locked: false, target: null, choices: [], lastTarget: null };
    if (els.round.open) els.round.close();
    renderLearning();
    nextQuestion();
  }

  function nextQuestion() {
    if (!state.game) return;
    const local = currentItems();
    const key = state.kind === "hanzi" ? "char" : "word";
    const targetPool = local.filter((item) => item[key] !== state.game.lastTarget);
    const target = targetPool[Math.floor(Math.random() * targetPool.length)];
    const distractors = shuffle(local.filter((item) => item[key] !== target[key])).slice(0, 2);
    state.game.target = target;
    state.game.lastTarget = target[key];
    state.game.choices = shuffle([target, ...distractors]);
    state.game.locked = false;
    renderGame();
    window.setTimeout(speakTarget, 180);
  }

  function renderGame() {
    const game = state.game;
    if (!game?.target) return;
    const key = state.kind === "hanzi" ? "char" : "word";
    const isQuiz = state.mode === "quiz";
    els.gameMode.classList.toggle("quiz", isQuiz);
    els.gameEyebrow.textContent = isQuiz ? "LOOK & CHOOSE" : "LISTEN & FIND";
    els.gameTitle.textContent = isQuiz ? "看一看，选答案" : "听一听，找一找";
    els.quizPrompt.hidden = !isQuiz;
    els.quizEmoji.textContent = game.target.emoji;
    if (state.kind === "hanzi") {
      els.quizQuestion.textContent = currentLevel() === "seed" ? "图片里是哪个字？" : `「${game.target.word.replace(game.target.char, "？")}」缺少哪个字？`;
    } else {
      els.quizQuestion.textContent = `「${game.target.zh}」用英语怎么说？`;
    }
    els.hearLabel.textContent = isQuiz ? "听题目" : "再听一遍";
    document.querySelector(".game-note").textContent = isQuiz ? "答错也没关系，再看一看图片" : "答错也没关系，可以再听一次";
    updateStreak();
    els.gameProgress.innerHTML = Array.from({ length: 5 }, (_, index) => `<i class="${index < game.round ? "done" : index === game.round ? "current" : ""}"></i>`).join("");
    els.gameProgress.setAttribute("aria-label", `第 ${game.round + 1} 题，共 5 题`);
    els.choices.dataset.target = game.target[key];
    els.choices.dataset.round = String(game.round);
    els.choices.dataset.mode = state.mode;
    els.choices.replaceChildren();
    game.choices.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = `answer-card ${state.kind}${state.kind === "english" && item[key].length >= 8 ? " long-word" : ""}`;
      button.dataset.index = String(index);
      button.dataset.value = item[key];
      button.setAttribute("aria-label", `${state.kind === "hanzi" ? "汉字" : "单词"} ${item[key]}`);
      const emoji = document.createElement("span");
      emoji.className = "answer-emoji";
      emoji.textContent = item.emoji;
      const main = document.createElement("span");
      main.className = "answer-main";
      main.textContent = item[key];
      button.append(emoji, main);
      button.addEventListener("click", () => answerGame(index));
      els.choices.append(button);
    });
  }

  function updateStreak() {
    const streak = state.game?.streak || 0;
    els.streakBadge.hidden = streak < 2;
    els.streakBadge.textContent = `🌟 连续答对 ${streak} 题`;
    if (streak >= 2) {
      els.streakBadge.classList.remove("pop");
      void els.streakBadge.offsetWidth;
      els.streakBadge.classList.add("pop");
    }
  }

  function flyStar(button) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = button.getBoundingClientRect();
    const to = els.stars.getBoundingClientRect();
    const star = document.createElement("span");
    star.className = "reward-star";
    star.textContent = "⭐";
    star.style.left = `${from.left + from.width / 2}px`;
    star.style.top = `${from.top + from.height / 2}px`;
    document.body.append(star);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const animation = star.animate([
      { transform: "translate(-50%, -50%) scale(.6)", opacity: 0 },
      { transform: "translate(-50%, -80%) scale(1.4)", opacity: 1, offset: .25 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6)`, opacity: .2 }
    ], { duration: 650, easing: "cubic-bezier(.2,.7,.3,1)" });
    animation.onfinish = () => star.remove();
  }

  function answerGame(index) {
    const game = state.game;
    if (!game || game.locked) return;
    const button = els.choices.querySelector(`[data-index="${index}"]`);
    const key = state.kind === "hanzi" ? "char" : "word";
    if (game.choices[index][key] !== game.target[key]) {
      game.streak = 0;
      updateStreak();
      button.classList.remove("wrong");
      void button.offsetWidth;
      button.classList.add("wrong");
      showToast(state.mode === "quiz" ? "再看一看，试试其他按钮" : "没关系，再听一次试试");
      playReward("wrong");
      return;
    }

    game.locked = true;
    game.streak += 1;
    button.classList.add("correct");
    state.stars += 1;
    if (state.kind === "hanzi") state.flowers += 1;
    else state.stickers += 1;
    saveProgress();
    updateHeader();
    updateStreak();
    flyStar(button);
    playReward(game.streak >= 3 ? "streak" : "correct");
    showToast(game.streak >= 3 ? `太棒了，连续答对 ${game.streak} 题！` : "答对啦，得到一颗星星！");
    confetti(10 + game.streak * 2);
    window.setTimeout(() => {
      if (game.round === 4) {
        finishRound();
        return;
      }
      game.round += 1;
      nextQuestion();
    }, 850);
  }

  function speakTarget() {
    if (!state.game?.target) return;
    const target = state.game.target;
    if (state.kind === "hanzi") speak(state.mode === "quiz" && currentLevel() !== "seed" ? target.word : target.char, "zh-CN");
    else speak(target.word, "en-US");
  }

  function finishRound() {
    els.rewardIcon.textContent = state.kind === "hanzi" ? "🌻" : "🧸";
    els.roundSummary.textContent = state.kind === "hanzi" ? "你种下了 5 朵小花，还得到 5 颗星星！" : "你收集了 5 张贴纸，还得到 5 颗星星！";
    els.round.showModal();
    playReward("finish");
    confetti(36);
  }

  function renderLetters() {
    document.title = "字母泡泡 · 宝宝学习乐园";
    const item = DATA.letters[state.letterIndex];
    els.letterPair.textContent = `${item.letter}${item.letter.toLowerCase()}`;
    els.letterEmoji.textContent = item.emoji;
    els.letterWord.textContent = item.word;
    els.letterPosition.textContent = `${state.letterIndex + 1} / 26`;
    els.letterCard.setAttribute("aria-label", `听字母 ${item.letter} 和单词 ${item.word}`);
    els.letterGrid.replaceChildren();
    DATA.letters.forEach((letter, index) => {
      const button = document.createElement("button");
      button.textContent = `${letter.letter}${letter.letter.toLowerCase()}`;
      button.setAttribute("aria-label", `字母 ${letter.letter}`);
      button.classList.toggle("active", index === state.letterIndex);
      button.addEventListener("click", () => selectLetter(index, true));
      els.letterGrid.append(button);
    });
    if (!state.seen.letters.includes(item.letter)) {
      state.seen.letters.push(item.letter);
      saveProgress();
    }
  }

  function selectLetter(index, read = false) {
    state.letterIndex = (index + 26) % 26;
    renderLetters();
    if (read) speakCurrentLetter();
  }

  function speakCurrentLetter() {
    const item = DATA.letters[state.letterIndex];
    speak(`${item.letter}. ${item.word}`, "en-US");
  }

  function speak(text, lang) {
    if (state.muted || !("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = .78;
      utterance.pitch = 1.08;
      speechSynthesis.speak(utterance);
    } catch (_) {}
  }

  function getAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    if (!audioContext) audioContext = new AudioContext();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  }

  function playNote(frequency, { start = 0, duration = .13, endFrequency = frequency, type = "sine", volume = .12 } = {}) {
    if (state.muted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime + start;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, endFrequency), now + duration);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + .014);
      gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(now);
      oscillator.stop(now + duration + .03);
    } catch (_) {}
  }

  function tone(start, duration, end) {
    playNote(start, { duration, endFrequency: end, volume: .12 });
  }

  function playReward(name) {
    if (state.muted) return;
    if (name === "wrong") {
      // 短促、轻轻失落的下行两声，不刺耳
      playNote(392, { duration: .12, endFrequency: 370, type: "sine", volume: .14 });
      playNote(311, { start: .13, duration: .19, endFrequency: 262, type: "sine", volume: .12 });
      return;
    }
    if (name === "finish") {
      [523, 659, 784, 1046, 1318].forEach((frequency, index) => playNote(frequency, { start: index * .105, duration: .2, endFrequency: frequency * 1.02, type: "triangle", volume: .14 }));
      return;
    }
    if (name === "streak") {
      [784, 1046, 1318, 1568].forEach((frequency, index) => playNote(frequency, { start: index * .085, duration: .15, endFrequency: frequency * 1.02, type: "triangle", volume: .14 }));
      return;
    }
    // 答对：明亮的上行三连音（G5-C6-E6）
    [784, 1046, 1318].forEach((frequency, index) => playNote(frequency, { start: index * .08, duration: .16, endFrequency: frequency * 1.03, type: "triangle", volume: .15 }));
  }

  function toggleSound() {
    state.muted = !state.muted;
    if (state.muted && "speechSynthesis" in window) speechSynthesis.cancel();
    saveProgress();
    updateHeader();
    if (!state.muted) tone(600, .12, 800);
  }

  function showToast(text) {
    clearTimeout(toastTimer);
    els.toast.textContent = text;
    els.toast.classList.add("show");
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1400);
  }

  function confetti(count) {
    const colors = ["#f1bb50", "#e88a7b", "#78b68a", "#75b9d2", "#a48ac1"];
    for (let index = 0; index < count; index += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.background = colors[index % colors.length];
      piece.style.setProperty("--x", `${(Math.random() - .5) * 85}vw`);
      piece.style.setProperty("--y", `${25 + Math.random() * 55}vh`);
      piece.style.setProperty("--rotation", `${Math.random() * 700 - 350}deg`);
      piece.style.setProperty("--duration", `${.8 + Math.random()}s`);
      document.body.append(piece);
      setTimeout(() => piece.remove(), 2000);
    }
  }

  function shuffle(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }

  document.addEventListener("pointerdown", () => {
    if (!state.muted) getAudioContext();
  }, { once: true, passive: true });

  document.querySelectorAll("[data-go-home]").forEach((button) => button.addEventListener("click", () => showView("home")));
  document.querySelectorAll("[data-module]").forEach((button) => button.addEventListener("click", () => openModule(button.dataset.module)));
  document.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.mode === "game" || button.dataset.mode === "quiz") startGame(state.kind, button.dataset.mode);
    else {
      state.mode = "learn";
      state.game = null;
      renderLearning();
    }
  }));
  document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => $(button.dataset.close).close()));
  [els.parent, els.round].forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }));
  els.round.addEventListener("cancel", (event) => {
    event.preventDefault();
    state.mode = "learn";
    state.game = null;
    els.round.close();
    renderLearning();
  });
  els.card.addEventListener("click", speakCard);
  $("prevCard").addEventListener("click", () => changeCard(-1));
  $("nextCard").addEventListener("click", () => changeCard(1));
  $("speakSentence").addEventListener("click", () => speak(currentItems()[state.cardIndex].sentence, state.kind === "hanzi" ? "zh-CN" : "en-US"));
  els.hear.addEventListener("click", speakTarget);
  $("replayButton").addEventListener("click", () => startGame(state.kind, state.mode));
  $("backToCards").addEventListener("click", () => {
    state.mode = "learn";
    state.game = null;
    els.round.close();
    renderLearning();
  });
  $("prevLetter").addEventListener("click", () => selectLetter(state.letterIndex - 1, true));
  $("nextLetter").addEventListener("click", () => selectLetter(state.letterIndex + 1, true));
  els.letterCard.addEventListener("click", speakCurrentLetter);
  els.sound.addEventListener("click", toggleSound);
  $("parentButton").addEventListener("click", () => els.parent.showModal());

  updateHeader();
  renderHome();
})();
