(() => {
  "use strict";

  const CROPS = {
    bean: { icon: "🫘", zh: "豆豆", en: "Bean", color: "#8fca55", factZh: "豆豆先开花，再长出鼓鼓的豆荚。", factEn: "Beans bloom first, then grow plump little pods." },
    sunflower: { icon: "🌻", zh: "向日葵", en: "Sunflower", color: "#f7c843", factZh: "向日葵喜欢阳光，花盘里藏着许多种子。", factEn: "Sunflowers love sunshine, and their centers hold many seeds." },
    tulip: { icon: "🌷", zh: "郁金香", en: "Tulip", color: "#f0808d", factZh: "郁金香像一只彩色的小杯子，春天开放。", factEn: "A tulip looks like a little colorful cup that opens in spring." }
  };

  const TASKS = [
    { id: "plant", tool: "seed", zh: ["把种子放进小土坑", "点一点发光的播种按钮"], en: ["Put the seed in the soil", "Tap the glowing seed button"] },
    { id: "water", tool: "water", zh: ["给小种子喝口水", "点水滴，也可以直接点田地"], en: ["Give the seed a drink", "Tap the water drop or the soil"] },
    { id: "sun", tool: "sun", zh: ["请太阳公公帮帮忙", "暖暖的阳光让小芽快快长"], en: ["Ask the sun to help", "Warm sunshine helps the sprout grow"] },
    { id: "weed", tool: "weed", count: 3, zh: ["拔掉 3 棵小草", "点小草，给幼苗腾出地方"], en: ["Pull out 3 little weeds", "Tap each weed to make room"] },
    { id: "bug", tool: "bug", count: 3, zh: ["捉走 3 只小虫子", "点虫子，保护嫩嫩的叶子"], en: ["Catch 3 little bugs", "Tap each bug to protect the leaves"] },
    { id: "bloom", tool: "water", zh: ["再浇一次水，等花儿开", "猜猜你的植物会变成什么样"], en: ["Water once more and watch it bloom", "What will your plant look like?"] },
    { id: "harvest", tool: "basket", zh: ["把{crop}收进小篮子", "点篮子，收获你的劳动成果"], en: ["Put your {crop} in the basket", "Tap the basket to collect it"] }
  ];

  const TEXT = {
    zh: {
      brand: "嘟嘟四季农场", title: "小小农场主", bean: "豆豆", beanEnglish: "Bean", sunflower: "向日葵", sunflowerEnglish: "Sunflower", tulip: "郁金香", tulipEnglish: "Tulip",
      toolSeed: "播种", toolWater: "浇水", toolSun: "晒太阳", toolWeed: "除草", toolBug: "捉虫", toolBasket: "收获", footerNote: "不用着急，慢慢玩，每一步都很棒",
      harvestEyebrow: "丰收啦", again: "再种一颗", viewAlbum: "看看图鉴", albumEyebrow: "我的收藏", albumTitle: "收获图鉴", helpEyebrow: "怎么玩", helpTitle: "跟着小鸭一起种",
      helpOne: "先选一包喜欢的种子。", helpTwo: "看上面的任务，点发光的工具，也可以直接点田地。", helpThree: "拔掉小草、捉走虫子，最后把果实收进篮子。", gotIt: "知道啦",
      choose: "选一包喜欢的种子吧", chooseHint: "点一点种子，我们就能开始啦", ready: "准备", startBubble: "一起种地吧！", harvestTitle: "太棒了，小小农场主！", harvestText: "你收获了{crop}，还得到了一颗星星！",
      albumTotal: "已经收获 {count} 次，收集了 {stars} 颗星星", count: "收获 {count} 次", notYet: "等待收获", remaining: "还剩 {count} 个", nice: "做得真棒！", wrong: "先看看发光的工具哦", field: "点田地完成任务", close: "关闭", soundOff: "关闭声音", soundOn: "打开声音", toEnglish: "切换为英文", albumLabel: "打开收获图鉴"
    },
    en: {
      brand: "Dudu Sunny Farm", title: "Baby Farmer", bean: "Bean", beanEnglish: "豆豆", sunflower: "Sunflower", sunflowerEnglish: "向日葵", tulip: "Tulip", tulipEnglish: "郁金香",
      toolSeed: "Plant", toolWater: "Water", toolSun: "Sunshine", toolWeed: "Weed", toolBug: "Catch", toolBasket: "Harvest", footerNote: "Take your time. Every little step is wonderful",
      harvestEyebrow: "HARVEST TIME", again: "Plant again", viewAlbum: "My collection", albumEyebrow: "MY COLLECTION", albumTitle: "Harvest Album", helpEyebrow: "HOW TO PLAY", helpTitle: "Grow with Dudu Duck",
      helpOne: "Choose a packet of seeds you like.", helpTwo: "Follow the task and tap the glowing tool or the soil.", helpThree: "Pull weeds, catch bugs, then fill your basket.", gotIt: "Let's grow",
      choose: "Choose your favorite seeds", chooseHint: "Tap a seed packet to get started", ready: "READY", startBubble: "Let's grow together!", harvestTitle: "Well done, little farmer!", harvestText: "You harvested your {crop} and earned a star!",
      albumTotal: "{count} harvests and {stars} stars so far", count: "{count} harvested", notYet: "Not harvested", remaining: "{count} left", nice: "Great job!", wrong: "Try the glowing tool first", field: "Tap the soil for the next task", close: "Close", soundOff: "Mute sound", soundOn: "Turn on sound", toEnglish: "切换为中文", albumLabel: "Open harvest album"
    }
  };

  const STORAGE_KEY = "baby_farmer_v1";
  const saved = loadSaved();
  const state = {
    crop: null,
    step: 0,
    remaining: 0,
    stars: saved.stars,
    harvested: saved.harvested,
    lang: saved.lang,
    muted: saved.muted,
    busy: false,
    round: 0
  };

  const $ = (id) => document.getElementById(id);
  const els = {
    game: $("game"), starCount: $("starCount"), stepBadge: $("stepBadge"), taskTitle: $("taskTitle"), taskHint: $("taskHint"), miniProgress: $("miniProgress"),
    seedPicker: $("seedPicker"), tools: $("tools"), plant: $("plant"), plotButton: $("plotButton"), creatures: $("creatures"), actionLayer: $("actionLayer"), duckBubble: $("duckBubble"),
    languageButton: $("languageButton"), soundButton: $("soundButton"), albumButton: $("albumButton"), helpButton: $("helpButton"), harvestDialog: $("harvestDialog"),
    harvestIcon: $("harvestIcon"), harvestTitle: $("harvestTitle"), harvestText: $("harvestText"), albumDialog: $("albumDialog"), albumGrid: $("albumGrid"), albumTotal: $("albumTotal"),
    helpDialog: $("helpDialog"), againButton: $("againButton"), harvestAlbumButton: $("harvestAlbumButton"), toast: $("toast")
  };

  let audioContext = null;
  let toastTimer = null;
  let returnToHarvest = false;

  function loadSaved() {
    const fallback = { stars: 0, harvested: { bean: 0, sunflower: 0, tulip: 0 }, lang: "zh", muted: false };
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!value || typeof value !== "object") return fallback;
      return {
        stars: Number.isFinite(value.stars) && value.stars >= 0 ? Math.floor(value.stars) : 0,
        harvested: Object.fromEntries(Object.keys(CROPS).map((id) => [id, Number.isFinite(value.harvested?.[id]) && value.harvested[id] >= 0 ? Math.floor(value.harvested[id]) : 0])),
        lang: value.lang === "en" ? "en" : "zh",
        muted: value.muted === true
      };
    } catch (_) {
      return fallback;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ stars: state.stars, harvested: state.harvested, lang: state.lang, muted: state.muted }));
    } catch (_) {}
  }

  function t(key) {
    return TEXT[state.lang][key];
  }

  function cropName() {
    return CROPS[state.crop][state.lang];
  }

  function fill(template, values) {
    return Object.entries(values).reduce((text, [key, value]) => text.replaceAll(`{${key}}`, String(value)), template);
  }

  function renderStaticText() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = state.lang === "zh" ? "小小农场主 · Baby Farmer" : "Baby Farmer · 小小农场主";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = t(node.dataset.i18n);
      if (value) node.textContent = value;
    });
    els.languageButton.textContent = state.lang === "zh" ? "EN" : "中文";
    els.languageButton.setAttribute("aria-label", t("toEnglish"));
    els.soundButton.textContent = state.muted ? "🔇" : "🔊";
    els.soundButton.setAttribute("aria-label", state.muted ? t("soundOn") : t("soundOff"));
    els.albumButton.setAttribute("aria-label", t("albumLabel"));
    document.querySelectorAll("[data-close]").forEach((button) => button.setAttribute("aria-label", t("close")));
  }

  function renderTask() {
    els.miniProgress.replaceChildren();
    TASKS.forEach((_, index) => {
      const dot = document.createElement("i");
      if (state.crop && index < state.step) dot.className = "done";
      if (state.crop && index === state.step) dot.className = "current";
      els.miniProgress.append(dot);
    });

    if (!state.crop) {
      els.stepBadge.textContent = t("ready");
      els.taskTitle.textContent = t("choose");
      els.taskHint.textContent = t("chooseHint");
      els.duckBubble.textContent = t("startBubble");
      return;
    }

    const task = TASKS[state.step];
    const title = fill(task[state.lang][0], { crop: cropName() });
    let hint = task[state.lang][1];
    if (task.count && state.remaining < task.count) hint = `${hint} · ${fill(t("remaining"), { count: state.remaining })}`;
    els.stepBadge.textContent = `${state.step + 1} / ${TASKS.length}`;
    els.taskTitle.textContent = title;
    els.taskHint.textContent = hint;
    els.duckBubble.textContent = title;
  }

  function renderTools() {
    els.seedPicker.hidden = Boolean(state.crop);
    els.tools.hidden = !state.crop;
    document.querySelectorAll(".tool").forEach((button) => {
      const index = TASKS.findIndex((task) => task.tool === button.dataset.tool);
      button.classList.toggle("active", Boolean(state.crop) && TASKS[state.step].tool === button.dataset.tool);
      button.classList.toggle("done", Boolean(state.crop) && index >= 0 && index < state.step && TASKS[state.step].tool !== button.dataset.tool);
      button.setAttribute("aria-pressed", Boolean(state.crop) && TASKS[state.step].tool === button.dataset.tool ? "true" : "false");
    });
  }

  function renderPlant(animate = false) {
    els.plant.innerHTML = state.crop ? plantSvg(state.crop, state.step) : "";
    if (animate) {
      els.plant.classList.remove("grow");
      void els.plant.offsetWidth;
      els.plant.classList.add("grow");
    }
  }

  function render() {
    renderStaticText();
    renderTask();
    renderTools();
    renderPlant();
    els.starCount.textContent = state.stars;
    els.plotButton.setAttribute("aria-label", t("field"));
  }

  function plantSvg(crop, step) {
    if (step === 0) return "";
    if (step === 1) return `<svg viewBox="0 0 240 300"><ellipse cx="120" cy="265" rx="36" ry="11" fill="#74462e" opacity=".25"/><ellipse cx="120" cy="248" rx="23" ry="30" fill="#a36b39" transform="rotate(22 120 248)"/><path d="M106 234q18 8 26 28" fill="none" stroke="#d9a66a" stroke-width="5" stroke-linecap="round"/></svg>`;

    const heights = [0, 0, 72, 115, 145, 168, 190];
    const height = heights[Math.min(step, 6)];
    const top = 260 - height;
    const leaves = step >= 3 ? `
      <path d="M118 207Q68 163 52 194Q61 231 119 225Z" fill="#65ad4e" stroke="#438e40" stroke-width="4"/>
      <path d="M121 178Q167 137 190 166Q182 204 121 199Z" fill="#78bd56" stroke="#438e40" stroke-width="4"/>
      <path d="M119 225Q83 208 73 231Q89 254 120 244Z" fill="#7abd58" stroke="#438e40" stroke-width="4"/>` : `
      <path d="M119 233Q82 199 68 221Q76 251 120 250Z" fill="#73bb54" stroke="#438e40" stroke-width="4"/>
      <path d="M121 232Q152 198 174 219Q166 249 120 250Z" fill="#86c85e" stroke="#438e40" stroke-width="4"/>`;
    let crown = "";
    if (step === 4 || step === 5) {
      crown = `<path d="M104 ${top + 14}Q101 ${top - 13} 120 ${top - 23}Q140 ${top - 11} 135 ${top + 15}Z" fill="${crop === "tulip" ? "#e98791" : crop === "sunflower" ? "#f2bd42" : "#f5f1c7"}" stroke="#549545" stroke-width="4"/>`;
    }
    if (step >= 6) {
      if (crop === "sunflower") {
        const petals = Array.from({ length: 12 }, (_, i) => `<ellipse cx="120" cy="${top - 36}" rx="15" ry="34" fill="#ffd34f" stroke="#e8a936" stroke-width="3" transform="rotate(${i * 30} 120 ${top})"/>`).join("");
        crown = `${petals}<circle cx="120" cy="${top}" r="34" fill="#8b5c35"/><circle cx="110" cy="${top - 9}" r="18" fill="#a87640" opacity=".7"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${101 + (i % 4) * 12}" cy="${top - 14 + Math.floor(i / 4) * 13}" r="3" fill="#5e432d"/>`).join("")}`;
      } else if (crop === "tulip") {
        crown = `<path d="M82 ${top - 20}Q91 ${top - 2} 100 ${top - 24}Q111 ${top - 8} 120 ${top - 30}Q132 ${top - 7} 141 ${top - 25}Q148 ${top - 4} 158 ${top - 20}L153 ${top + 23}Q120 ${top + 53} 87 ${top + 23}Z" fill="#f28c9c" stroke="#d7657c" stroke-width="4"/><path d="M120 ${top - 24}V${top + 29}" stroke="#f9b1ba" stroke-width="5"/>`;
      } else {
        crown = `<g transform="translate(0 ${top - 65})"><path d="M120 55Q93 18 75 42Q76 69 119 71Z" fill="#fff8db" stroke="#d8d99c" stroke-width="4"/><path d="M120 55Q146 18 166 42Q163 69 121 71Z" fill="#fff8db" stroke="#d8d99c" stroke-width="4"/><circle cx="120" cy="57" r="14" fill="#f3cd53"/><path d="M112 91Q82 112 93 161Q112 175 119 153L126 100Z" fill="#8fca55" stroke="#4f9344" stroke-width="5"/><path d="M138 83Q168 103 157 148Q140 163 132 143L127 93Z" fill="#9bd160" stroke="#4f9344" stroke-width="5"/><circle cx="105" cy="132" r="5" fill="#c4e487"/><circle cx="148" cy="121" r="5" fill="#c4e487"/></g>`;
      }
    }
    return `<svg viewBox="0 0 240 300"><ellipse cx="120" cy="272" rx="52" ry="12" fill="#5f462f" opacity=".2"/><path d="M120 263Q112 ${top + 90} 120 ${top + 8}" fill="none" stroke="#4c9745" stroke-width="12" stroke-linecap="round"/>${leaves}${crown}</svg>`;
  }

  function selectCrop(crop) {
    if (state.busy || !CROPS[crop]) return;
    state.round += 1;
    state.crop = crop;
    state.step = 0;
    state.remaining = 0;
    els.creatures.replaceChildren();
    render();
    tone(520, .12, 720);
    speak(`${cropName()}。${TASKS[0][state.lang][0]}`);
  }

  function perform(tool) {
    if (!state.crop || state.busy) return;
    const task = TASKS[state.step];
    if (task.tool !== tool) {
      const active = document.querySelector(".tool.active");
      active?.classList.remove("wiggle");
      void active?.offsetWidth;
      active?.classList.add("wiggle");
      showToast(t("wrong"));
      return;
    }

    if (task.id === "weed" || task.id === "bug") {
      const target = els.creatures.querySelector(".creature:not(.removed)");
      if (target) removeCreature(target);
      return;
    }
    if (task.id === "harvest") {
      harvest();
      return;
    }

    state.busy = true;
    const round = state.round;
    if (task.id === "plant") animateSeed();
    if (task.id === "water" || task.id === "bloom") animateWater();
    if (task.id === "sun") animateSun();
    tone(task.id === "sun" ? 660 : 440, .16, task.id === "sun" ? 920 : 620);
    window.setTimeout(() => {
      if (round !== state.round) return;
      state.busy = false;
      els.actionLayer.replaceChildren();
      els.game.classList.remove("sunshine");
      advance();
    }, 1150);
  }

  function advance() {
    state.step += 1;
    state.remaining = TASKS[state.step]?.count || 0;
    renderTask();
    renderTools();
    renderPlant(true);
    setupCreatures();
    tone(620, .12, 780);
    window.setTimeout(() => speak(TASKS[state.step][state.lang][0]), 250);
  }

  function setupCreatures() {
    els.creatures.replaceChildren();
    const task = TASKS[state.step];
    if (!task?.count) return;
    const positions = [[17, 60], [73, 62], [46, 72]];
    const icons = task.id === "weed" ? ["🌿", "🌱", "🌿"] : ["🐛", "🐞", "🐛"];
    positions.forEach(([left, top], index) => {
      const button = document.createElement("button");
      button.className = "creature";
      button.style.left = `${left}%`;
      button.style.top = `${top}%`;
      button.textContent = icons[index];
      button.setAttribute("aria-label", task[state.lang][0]);
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        removeCreature(button);
      });
      els.creatures.append(button);
    });
  }

  function removeCreature(button) {
    if (state.busy || button.classList.contains("removed")) return;
    button.classList.add("removed");
    state.remaining = Math.max(0, state.remaining - 1);
    tone(state.step === 3 ? 360 : 720, .1, state.step === 3 ? 260 : 960);
    window.setTimeout(() => button.remove(), 260);
    if (state.remaining === 0) {
      state.busy = true;
      const round = state.round;
      window.setTimeout(() => {
        if (round !== state.round) return;
        state.busy = false;
        advance();
        showToast(t("nice"));
      }, 420);
    } else {
      renderTask();
    }
  }

  function animateSeed() {
    const seed = document.createElement("span");
    seed.className = "seed-drop";
    seed.textContent = "🌰";
    els.actionLayer.append(seed);
  }

  function animateWater() {
    const wrap = document.createElement("div");
    wrap.innerHTML = `<div class="water-can"><svg viewBox="0 0 140 120"><path d="M40 39Q4 19 10 62Q15 87 43 71" fill="none" stroke="#4b9cbd" stroke-width="12"/><path d="M35 32H103V103H42Q28 70 35 32Z" fill="#79cbe4" stroke="#408ba9" stroke-width="5"/><path d="M101 53 132 26 139 41 105 79Z" fill="#79cbe4" stroke="#408ba9" stroke-width="5"/><path d="M52 32Q65 4 88 32" fill="none" stroke="#408ba9" stroke-width="7"/><circle cx="52" cy="65" r="8" fill="#c2edf4" opacity=".8"/></svg></div><div class="water-drops"><i></i><i></i><i></i><i></i></div>`;
    els.actionLayer.append(wrap);
  }

  function animateSun() {
    const sun = document.createElement("span");
    sun.className = "sun-burst";
    sun.textContent = "☀️";
    els.actionLayer.append(sun);
    els.game.classList.add("sunshine");
  }

  function harvest() {
    if (state.busy) return;
    state.busy = true;
    state.stars += 1;
    state.harvested[state.crop] += 1;
    save();
    els.starCount.textContent = state.stars;
    els.harvestIcon.textContent = CROPS[state.crop].icon;
    els.harvestTitle.textContent = t("harvestTitle");
    els.harvestText.textContent = fill(t("harvestText"), { crop: cropName() });
    els.harvestDialog.showModal();
    confetti();
    tone(523, .15, 659);
    window.setTimeout(() => tone(659, .15, 784), 150);
    window.setTimeout(() => tone(784, .3, 1046), 300);
    speak(t("harvestTitle"));
  }

  function resetRound() {
    state.round += 1;
    state.crop = null;
    state.step = 0;
    state.remaining = 0;
    state.busy = false;
    els.harvestDialog.close();
    els.actionLayer.replaceChildren();
    els.creatures.replaceChildren();
    render();
  }

  function openAlbum() {
    returnToHarvest = els.harvestDialog.open;
    if (returnToHarvest) els.harvestDialog.close();
    els.albumGrid.replaceChildren();
    Object.entries(CROPS).forEach(([id, crop]) => {
      const count = state.harvested[id];
      const card = document.createElement("article");
      card.className = `album-card${count ? "" : " locked"}`;
      const emoji = document.createElement("span");
      emoji.className = "album-emoji";
      emoji.textContent = count ? crop.icon : "❔";
      const title = document.createElement("h3");
      title.textContent = crop[state.lang];
      const fact = document.createElement("p");
      fact.textContent = count ? crop[state.lang === "zh" ? "factZh" : "factEn"] : t("notYet");
      const badge = document.createElement("span");
      badge.className = "album-count";
      badge.textContent = count ? fill(t("count"), { count }) : "⭐ 0";
      card.append(emoji, title, fact, badge);
      els.albumGrid.append(card);
    });
    els.albumTotal.textContent = fill(t("albumTotal"), { count: Object.values(state.harvested).reduce((sum, count) => sum + count, 0), stars: state.stars });
    els.albumDialog.showModal();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("show");
    toastTimer = window.setTimeout(() => els.toast.classList.remove("show"), 1500);
  }

  function tone(start, duration, end) {
    if (state.muted) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      audioContext ||= new AudioContext();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(start, now);
      oscillator.frequency.exponentialRampToValueAtTime(end, now + duration);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(.16, now + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + duration + .03);
    } catch (_) {}
  }

  function speak(text) {
    if (state.muted || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = state.lang === "zh" ? "zh-CN" : "en-US";
      utterance.rate = .85;
      utterance.pitch = 1.15;
      window.speechSynthesis.speak(utterance);
    } catch (_) {}
  }

  function confetti() {
    const colors = ["#f39a3f", "#ffd74e", "#72bf65", "#69c5df", "#ee8296", "#a78bda"];
    for (let i = 0; i < 48; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--x", `${(Math.random() - .5) * 100}vw`);
      piece.style.setProperty("--y", `${25 + Math.random() * 60}vh`);
      piece.style.setProperty("--rotation", `${Math.random() * 900 - 450}deg`);
      piece.style.setProperty("--duration", `${1 + Math.random() * 1.1}s`);
      document.body.append(piece);
      window.setTimeout(() => piece.remove(), 2300);
    }
  }

  document.querySelectorAll(".seed-card").forEach((button) => button.addEventListener("click", () => selectCrop(button.dataset.crop)));
  document.querySelectorAll(".tool").forEach((button) => button.addEventListener("click", () => perform(button.dataset.tool)));
  document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => $(button.dataset.close).close()));
  [els.albumDialog, els.helpDialog].forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }));
  els.albumDialog.addEventListener("close", () => {
    if (returnToHarvest && state.busy && state.crop && state.step === 6) {
      returnToHarvest = false;
      els.harvestDialog.showModal();
    }
  });
  els.harvestDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    resetRound();
  });
  els.plotButton.addEventListener("click", () => perform(TASKS[state.step]?.tool));
  els.languageButton.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    save();
    render();
    tone(520, .1, 680);
  });
  els.soundButton.addEventListener("click", () => {
    state.muted = !state.muted;
    if (state.muted && "speechSynthesis" in window) window.speechSynthesis.cancel();
    save();
    renderStaticText();
    if (!state.muted) tone(600, .12, 800);
  });
  els.albumButton.addEventListener("click", openAlbum);
  els.harvestAlbumButton.addEventListener("click", openAlbum);
  els.helpButton.addEventListener("click", () => els.helpDialog.showModal());
  els.againButton.addEventListener("click", resetRound);

  render();
})();
