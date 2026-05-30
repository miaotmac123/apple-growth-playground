const profile = {
  chineseName: "张宝琦",
  englishName: "Apple",
  age: 3,
};

const STORAGE_KEY = "apple-growth-v1";
const assets = {
  appleMascot: "./assets/library/images/stickers/apple-mascot.png",
  learningIsland: "./assets/library/images/stickers/learning-island.png",
  mathApples: "./assets/library/images/stickers/math-apples.png",
  alphabetBlocks: "./assets/library/images/stickers/alphabet-blocks.png",
  lightHero: "./assets/library/images/stickers/light-hero.png",
  brushTeeth: "./assets/library/images/stickers/brush-teeth.png",
  waterCup: "./assets/library/images/stickers/water-cup.png",
  toyBox: "./assets/library/images/stickers/toy-box.png",
  bedtimeStory: "./assets/library/images/stickers/bedtime-story.png",
  growthGarden: "./assets/library/images/stickers/growth-garden.png",
  starBadge: "./assets/library/images/stickers/star-badge.png",
  wrongBook: "./assets/library/images/stickers/wrong-book.png",
  treasureReward: "./assets/library/images/stickers/treasure-reward.png",
  happyCloud: "./assets/library/images/stickers/happy-cloud.png",
};

const heroes = [
  ["tiga", "迪迦", ["./assets/ultraman/tiga.png"]],
  ["dyna", "戴拿", ["./assets/ultraman/dyna.png"]],
  ["gaia", "盖亚", ["./assets/ultraman/gaia.png"]],
  ["cosmos", "高斯", ["./assets/ultraman/cosmos.png"]],
  ["zero", "赛罗", ["./assets/ultraman/zero.png", "./assets/ultraman-extra/zero.png"]],
  ["ginga", "银河", ["./assets/ultraman/ginga.png"]],
  ["orb", "欧布", ["./assets/ultraman/orb.png", "./assets/ultraman-extra/orb.png"]],
  ["geed", "捷德", ["./assets/ultraman/geed.png", "./assets/ultraman-extra/ceed.png"]],
  ["taiga", "泰迦", ["./assets/ultraman/taiga.png"]],
  ["z", "泽塔", ["./assets/ultraman/z.png", "./assets/ultraman-extra/z.png"]],
  ["trigger", "特利迦", ["./assets/ultraman/trigger.png"]],
  ["decker", "德凯", ["./assets/ultraman/decker.png"]],
  ["nice", "纳伊斯", ["./assets/ultraman-extra/nice.png"]],
  ["neos", "奈欧斯", ["./assets/ultraman-extra/neos.png"]],
  ["seven-21", "赛文21", ["./assets/ultraman-extra/seven-21.png"]],
  ["max", "麦克斯", ["./assets/ultraman-extra/max.png"]],
  ["xenon", "杰诺", ["./assets/ultraman-extra/xenon.png"]],
  ["mebius", "梦比优斯", ["./assets/ultraman-extra/mebius.png"]],
  ["hikari", "希卡利", ["./assets/ultraman-extra/hikari.png"]],
  ["saga", "赛迦", ["./assets/ultraman-extra/saga.png"]],
  ["victory", "维克特利", ["./assets/ultraman-extra/victory.png"]],
  ["ribut", "利布特", ["./assets/ultraman-extra/ribut.png"]],
  ["x", "艾克斯", ["./assets/ultraman-extra/x.png"]],
  ["rosso", "罗索", ["./assets/ultraman-extra/rosso.png"]],
  ["blu", "布鲁", ["./assets/ultraman-extra/blu.png"]],
  ["ruebe", "罗布", ["./assets/ultraman-extra/ruebe.png"]],
  ["grigio", "格丽乔", ["./assets/ultraman-extra/grigio.png"]],
  ["groob", "格罗布", ["./assets/ultraman-extra/groob.png"]],
  ["tregear", "托雷基亚", ["./assets/ultraman-extra/treguar.png"]],
  ["belial", "贝利亚", ["./assets/ultraman-extra/belial.png"]],
  ["glitter-tiga", "闪耀迪迦", ["./assets/ultraman-extra/glitter-tiga.png"]],
  ["dark-ultraman", "黑暗初代", ["./assets/ultraman-extra/dark-ultraman.png"]],
  ["ginga-victory", "银河维克特利", ["./assets/ultraman-extra/ginga-victory.png"]],
].map(([id, name, images]) => ({ id, name, images, audio: `./assets/audio/heroes/${id}.m4a`, phrase: `谁是${name}？` }));

const modules = [
  { id: "learn", title: "学习岛", subtitle: "数字、字母、错题", image: assets.learningIsland, color: "#3b82f6" },
  { id: "hero", title: "英雄乐园", subtitle: "奥特曼认图", image: assets.lightHero, color: "#ff5d6c" },
  { id: "life", title: "生活小屋", subtitle: "刷牙喝水收玩具", image: assets.happyCloud, color: "#22c55e" },
  { id: "garden", title: "成长花园", subtitle: "星星、徽章、记录", image: assets.growthGarden, color: "#8b7cff" },
];

const habits = [
  { id: "brush", title: "刷牙", speak: "Apple 记得刷牙了吗？", image: assets.brushTeeth, color: "#3b82f6" },
  { id: "water", title: "喝水", speak: "Apple 喝水了吗？", image: assets.waterCup, color: "#06b6d4" },
  { id: "toys", title: "收玩具", speak: "Apple 把玩具送回家了吗？", image: assets.toyBox, color: "#f59e0b" },
  { id: "story", title: "睡前故事", speak: "Apple 今天听睡前故事了吗？", image: assets.bedtimeStory, color: "#8b7cff" },
  { id: "hug", title: "需要抱抱", speak: "张宝琦今天也可以要一个大抱抱。", image: assets.happyCloud, color: "#ff5d6c" },
  { id: "fruit", title: "吃水果", speak: "Apple 今天吃水果了吗？", image: assets.appleMascot, color: "#22c55e" },
];

const matchItems = [
  { id: "apple", name: "Apple", image: assets.appleMascot },
  { id: "math-apples", name: "苹果数字", image: assets.mathApples },
  { id: "blocks", name: "字母积木", image: assets.alphabetBlocks },
  { id: "brush", name: "牙刷", image: assets.brushTeeth },
  { id: "water", name: "水杯", image: assets.waterCup },
  { id: "toy-box", name: "玩具箱", image: assets.toyBox },
  { id: "story", name: "故事书", image: assets.bedtimeStory },
  { id: "light-hero", name: "光之英雄", image: assets.lightHero },
  ...heroes.slice(0, 10).map((hero) => ({ id: `hero-${hero.id}`, name: hero.name, image: hero.images[0] })),
];

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const reward = document.querySelector("#reward");
const rewardIcon = document.querySelector("#rewardIcon");
const rewardTitle = document.querySelector("#rewardTitle");
const rewardDetail = document.querySelector("#rewardDetail");
const rewardButton = document.querySelector("#rewardButton");

let route = "home";
let learningTab = "math";
let quiz = null;
let rewardTimer = null;
let speakTimer = null;
let lastPreviewName = "";
let currentPreviewAudio = null;
const heroAudioCache = new Map();

const state = loadState();

function defaultState() {
  return {
    stars: 0,
    badges: [],
    settings: { rounds: 5, sound: true },
    wrongBook: [],
    sessions: [],
    habits: {},
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function choice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pickHeroImage(hero) {
  return choice(hero.images);
}

function say(text) {
  if (!state.settings.sound || !("speechSynthesis" in window)) return;
  clearTimeout(speakTimer);
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = /[A-Za-z]/.test(text) && !/[\u4e00-\u9fa5]/.test(text) ? "en-US" : "zh-CN";
  utterance.rate = 0.82;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

function sayLater(text, delay = 220) {
  clearTimeout(speakTimer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speakTimer = setTimeout(() => say(text), delay);
}

function stopPreviewAudio() {
  if (!currentPreviewAudio) return;
  currentPreviewAudio.pause();
  currentPreviewAudio.currentTime = 0;
  currentPreviewAudio = null;
}

function playHeroPreview(heroId) {
  const hero = heroes.find((item) => item.id === heroId);
  if (!hero || !state.settings.sound) return;

  clearTimeout(speakTimer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  stopPreviewAudio();

  let audio = heroAudioCache.get(heroId);
  if (!audio) {
    audio = new Audio(hero.audio);
    audio.preload = "auto";
    heroAudioCache.set(heroId, audio);
  }

  audio.currentTime = 0;
  currentPreviewAudio = audio;
  audio.play().catch(() => say(hero.name));
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => {
    toast.hidden = true;
  }, 1600);
}

function iconButton(label, content, action) {
  return `<button class="icon-button" type="button" aria-label="${label}" data-action="${action}">${content}</button>`;
}

function render() {
  app.innerHTML = `
    ${renderHeader()}
    <div class="view-stack">${renderRoute()}</div>
  `;
  bindAlbumPreviewAudio();
}

function bindAlbumPreviewAudio() {
  const cards = app.querySelectorAll(".album-card[data-say]");
  cards.forEach((card) => {
    const speakName = () => {
      const heroId = card.dataset.heroId;
      if (!heroId || heroId === lastPreviewName) return;
      lastPreviewName = heroId;
      playHeroPreview(heroId);
    };

    card.addEventListener("mouseenter", speakName);
    card.addEventListener("focus", speakName);
    card.addEventListener("mouseleave", () => {
      if (card.dataset.heroId === lastPreviewName) lastPreviewName = "";
    });
    card.addEventListener("blur", () => {
      if (card.dataset.heroId === lastPreviewName) lastPreviewName = "";
    });
  });
}

function renderHeader() {
  return `
    <header class="app-header">
      <button class="avatar" type="button" data-route="home" aria-label="回到首页">苹</button>
      <div>
        <p class="eyebrow">${profile.chineseName} · ${profile.age} 岁</p>
        <h1 class="title">${route === "home" ? "Apple 成长乐园" : routeTitle()}</h1>
        <p class="subtitle">${dailyGreeting()}</p>
      </div>
      <div class="pill-row">
        <span class="stat-pill">★ ${state.stars}</span>
        ${iconButton("声音开关", state.settings.sound ? "🔊" : "🔇", "toggle-sound")}
      </div>
    </header>
  `;
}

function routeTitle() {
  return modules.find((item) => item.id === route)?.title || "Apple 成长乐园";
}

function dailyGreeting() {
  const lines = [
    "张宝琦今天也会闪闪发光",
    "Apple 的小脑袋正在升级",
    "今天也给 Apple 一颗勇敢星",
    "慢慢来，宝琦已经很棒了",
  ];
  return lines[new Date().getDate() % lines.length];
}

function renderRoute() {
  if (quiz) return renderQuiz();
  if (route === "learn") return renderLearning();
  if (route === "hero") return renderHeroHub();
  if (route === "life") return renderLife();
  if (route === "garden") return renderGarden();
  return renderHome();
}

function renderHome() {
  return `
    <section class="hero-panel apple-card">
      <div>
        <p class="eyebrow">早上好，Apple</p>
        <h2 class="title">今天想去哪里玩？</h2>
        <p class="subtitle">学习一点点，玩一点点，张宝琦就会长出新的小星星。</p>
      </div>
      <img class="apple-mark image-mark" src="${assets.appleMascot}" alt="Apple 吉祥物" />
    </section>

    <section class="module-grid">
      ${modules
        .map(
          (item) => `
            <button class="module-card" type="button" data-route="${item.id}">
              <span class="module-icon image-icon" style="--card-color:${item.color}">
                <img src="${item.image}" alt="" />
              </span>
              <span>${item.subtitle}</span>
              <strong>${item.title}</strong>
            </button>
          `,
        )
        .join("")}
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>今日小目标</h2>
          <p>完成一组题，再给成长花园浇水。</p>
        </div>
        <button class="small-button" type="button" data-route="learn">开始</button>
      </div>
      ${renderSettings()}
    </section>
  `;
}

function renderSettings() {
  return `
    <div class="setting-row">
      <div>
        <strong>每次答题数量</strong>
        <p>适合 3 岁：短一点更有成就感</p>
      </div>
      <div class="segmented">
        ${[5, 10, 15]
          .map(
            (count) =>
              `<button class="${state.settings.rounds === count ? "active" : ""}" type="button" data-rounds="${count}">${count}</button>`,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderLearning() {
  return `
    <section class="section">
      <div class="toolbar">
        ${iconButton("回首页", "←", "home")}
        <div class="tabs">
          ${["match", "math", "english", "wrong"]
            .map(
              (tab) =>
                `<button class="tab-button ${learningTab === tab ? "active" : ""}" type="button" data-learning-tab="${tab}">${tabName(tab)}</button>`,
            )
            .join("")}
        </div>
      </div>
      ${renderLearningTab()}
    </section>
  `;
}

function tabName(tab) {
  return { match: "找一样", math: "数学", english: "字母", wrong: "错题" }[tab];
}

function renderLearningTab() {
  if (learningTab === "wrong") return renderWrongBook();
  if (learningTab === "match") {
    return `
      <div class="section-head">
        <div>
          <h2>找一样</h2>
          <p>看上面的大图片，Apple 点出一模一样的那个。</p>
        </div>
        <img class="section-sticker" src="${assets.appleMascot}" alt="" />
        <button class="primary-button" type="button" data-start-quiz="match">开始</button>
      </div>
      ${renderSettings()}
    `;
  }
  const isMath = learningTab === "math";
  return `
    <div class="section-head">
      <div>
        <h2>${isMath ? "数字小岛" : "字母小岛"}</h2>
        <p>${isMath ? "1 到 10 以内加减，听题后选答案。" : "听字母发音，Apple 来点选。"}</p>
      </div>
      <img class="section-sticker" src="${isMath ? assets.mathApples : assets.alphabetBlocks}" alt="" />
      <button class="primary-button" type="button" data-start-quiz="${isMath ? "math" : "english"}">开始</button>
    </div>
    ${renderSettings()}
  `;
}

function renderWrongBook() {
  if (state.wrongBook.length === 0) {
    return `
      <div class="section-head">
        <div>
          <h2>错题库空空的</h2>
          <p>Apple 现在还没有需要复习的小题。</p>
        </div>
      </div>
    `;
  }
  return `
    <div class="section-head">
      <div>
        <h2>错题库</h2>
        <p>${state.wrongBook.length} 道小题，复习完会获得勇敢星。</p>
      </div>
      <button class="primary-button" type="button" data-start-quiz="wrong">复习</button>
    </div>
    <div class="wrong-list">
      ${state.wrongBook
        .slice(-8)
        .reverse()
        .map(
          (item) => `
            <div class="wrong-item">
              <span class="badge-icon image-icon" style="--card-color:#ff5d6c"><img src="${assets.wrongBook}" alt="" /></span>
              <div>
                <strong>${item.prompt}</strong>
                <p>正确答案：${item.answerLabel}</p>
              </div>
              <span class="stat-pill">×${item.misses}</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderHeroHub() {
  return `
    <section class="section">
      <div class="toolbar">
        ${iconButton("回首页", "←", "home")}
        <button class="primary-button" type="button" data-start-quiz="hero">开始认图</button>
      </div>
      <div class="section-head">
        <div>
          <h2>奥特曼图鉴</h2>
          <p>${heroes.length} 位角色，鼠标移过去就会读名字。</p>
        </div>
      </div>
      <div class="album-grid">
        ${heroes
          .map(
            (hero) => `
              <button class="album-card" type="button" aria-label="${hero.name}" data-say="${hero.name}" data-hero-id="${hero.id}">
                <img src="${hero.images[0]}" alt="${hero.name}" />
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderLife() {
  const today = state.habits[todayKey()] || {};
  return `
    <section class="section">
      <div class="toolbar">
        ${iconButton("回首页", "←", "home")}
        <span class="stat-pill">今日 ${Object.values(today).filter(Boolean).length}/${habits.length}</span>
      </div>
      <div class="section-head">
        <div>
          <h2>生活小屋</h2>
          <p>Apple 完成一个小任务，成长花园就多一点阳光。</p>
        </div>
      </div>
      <div class="habit-grid">
        ${habits
          .map(
            (habit) => `
              <button class="habit-card ${today[habit.id] ? "done" : ""}" type="button" data-habit="${habit.id}">
                <span class="habit-icon image-icon" style="--card-color:${habit.color}"><img src="${habit.image}" alt="" /></span>
                <div>
                  <strong>${habit.title}</strong>
                  <p>${today[habit.id] ? "已经完成啦" : "点一下完成"}</p>
                </div>
                <span class="stat-pill">${today[habit.id] ? "✓" : "+1"}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderGarden() {
  const flowerCount = Math.min(10, Math.floor(state.stars / 5) + Object.keys(state.habits[todayKey()] || {}).length);
  return `
    <section class="section">
      <div class="toolbar">
        ${iconButton("回首页", "←", "home")}
        <span class="stat-pill">★ ${state.stars}</span>
      </div>
      <div class="section-head">
        <div>
          <h2>成长花园</h2>
          <p>张宝琦的每一次尝试，都会让这里长出新花。</p>
        </div>
      </div>
      <div class="garden">
        <img class="garden-sticker" src="${assets.growthGarden}" alt="" />
        ${Array.from({ length: 10 })
          .map((_, index) => `<span class="flower">${index < flowerCount ? ["🌸", "🌼", "🌷", "⭐"][index % 4] : "·"}</span>`)
          .join("")}
      </div>
      <div class="badge-grid" style="margin-top:12px">
        ${renderBadge("数学星", state.sessions.some((item) => item.type === "math"))}
        ${renderBadge("字母星", state.sessions.some((item) => item.type === "english"))}
        ${renderBadge("英雄星", state.sessions.some((item) => item.type === "hero"))}
        ${renderBadge("生活星", Object.values(state.habits[todayKey()] || {}).some(Boolean))}
      </div>
    </section>
  `;
}

function renderBadge(name, earned) {
  return `
    <div class="badge-card">
      <span class="badge-icon image-icon" style="--card-color:${earned ? "#ffd166" : "#cbd5e1"}">
        <img src="${earned ? assets.starBadge : assets.wrongBook}" alt="" />
      </span>
      <div>
        <strong>${name}</strong>
        <p>${earned ? "Apple 已经获得" : "继续努力解锁"}</p>
      </div>
      <span class="stat-pill">${earned ? "✓" : "…"}</span>
    </div>
  `;
}

function startQuiz(type) {
  const questions = buildQuestions(type);
  if (questions.length === 0) {
    showToast("错题库暂时没有题目");
    return;
  }
  quiz = {
    type,
    index: 0,
    correct: 0,
    questions,
    answered: false,
  };
  render();
  speakCurrentQuestion();
}

function buildQuestions(type) {
  const count = state.settings.rounds;
  if (type === "match") return buildMatchQuestions(count);
  if (type === "math") return Array.from({ length: count }, buildMathQuestion);
  if (type === "english") return Array.from({ length: count }, buildEnglishQuestion);
  if (type === "hero") return buildHeroQuestions(count);
  if (type === "wrong") return shuffle(state.wrongBook).slice(0, count).map(wrongToQuestion);
  return [];
}

function buildMathQuestion() {
  const plus = Math.random() > 0.35;
  let a = 1 + Math.floor(Math.random() * 9);
  let b = 1 + Math.floor(Math.random() * 9);
  if (!plus && b > a) [a, b] = [b, a];
  const answer = plus ? a + b : a - b;
  if (answer > 10) return buildMathQuestion();
  const choices = shuffle([answer, ...nearbyNumbers(answer).slice(0, 3)]);
  return {
    id: `math-${Date.now()}-${Math.random()}`,
    type: "math",
    prompt: `${a} ${plus ? "+" : "-"} ${b} = ?`,
    speak: `${a} ${plus ? "加" : "减"} ${b} 等于几？`,
    answerId: String(answer),
    answerLabel: String(answer),
    choices: choices.map((num) => ({ id: String(num), label: String(num), kind: "number" })),
  };
}

function buildMatchQuestions(count) {
  return shuffle(matchItems)
    .slice(0, count)
    .map((item) => {
      const options = shuffle([item, ...shuffle(matchItems.filter((value) => value.id !== item.id)).slice(0, 2)]);
      return {
        id: `match-${item.id}-${Date.now()}-${Math.random()}`,
        type: "match",
        prompt: "找一样",
        speak: "找一找，一样的是哪一个？",
        answerId: item.id,
        answerLabel: item.name,
        targetImage: item.image,
        choices: options.map((value) => ({
          id: value.id,
          label: value.name,
          image: value.image,
          kind: "image",
        })),
      };
    });
}

function nearbyNumbers(answer) {
  return shuffle(Array.from({ length: 11 }, (_, index) => index).filter((num) => num !== answer));
}

function buildEnglishQuestion() {
  const letter = choice(letters);
  const options = shuffle([letter, ...shuffle(letters.filter((item) => item !== letter)).slice(0, 3)]);
  return {
    id: `english-${letter}-${Date.now()}-${Math.random()}`,
    type: "english",
    prompt: `听一听，哪个是 ${letter}？`,
    speak: letter,
    answerId: letter,
    answerLabel: letter,
    choices: options.map((item) => ({ id: item, label: item, kind: "letter" })),
  };
}

function buildHeroQuestions(count) {
  return shuffle(heroes)
    .slice(0, count)
    .map((hero) => {
      const options = shuffle([hero, ...shuffle(heroes.filter((item) => item.id !== hero.id)).slice(0, 2)]);
      return {
        id: `hero-${hero.id}-${Date.now()}-${Math.random()}`,
        type: "hero",
        prompt: `谁是${hero.name}？`,
        speak: hero.phrase,
        answerId: hero.id,
        answerLabel: hero.name,
        choices: options.map((item) => ({
          id: item.id,
          label: item.name,
          image: pickHeroImage(item),
          kind: "image",
        })),
      };
    });
}

function wrongToQuestion(item) {
  if (item.type === "math") return buildMathQuestionFromWrong(item);
  if (item.type === "english") return buildEnglishQuestionFromWrong(item);
  return item.question;
}

function buildMathQuestionFromWrong(item) {
  const answer = Number(item.answerId);
  const choices = shuffle([answer, ...nearbyNumbers(answer).slice(0, 3)]);
  return {
    ...item.question,
    id: `${item.question.id}-retry-${Date.now()}`,
    choices: choices.map((num) => ({ id: String(num), label: String(num), kind: "number" })),
  };
}

function buildEnglishQuestionFromWrong(item) {
  const letter = item.answerId;
  const options = shuffle([letter, ...shuffle(letters.filter((value) => value !== letter)).slice(0, 3)]);
  return {
    ...item.question,
    id: `${item.question.id}-retry-${Date.now()}`,
    choices: options.map((value) => ({ id: value, label: value, kind: "letter" })),
  };
}

function renderQuiz() {
  const question = quiz.questions[quiz.index];
  const isImageQuiz = question.choices.some((item) => item.kind === "image");
  return `
    <section class="quiz-shell">
      <div class="quiz-top">
        ${iconButton("退出", "←", "quit-quiz")}
        <div class="progress-bar">${quiz.index + 1} / ${quiz.questions.length}</div>
        ${iconButton("再听一次", "🔊", "repeat-question")}
      </div>
      <div class="prompt-card">
        ${
          question.targetImage
            ? `<img class="target-image" src="${question.targetImage}" alt="${question.answerLabel}" />`
            : `<div class="prompt-main">${question.type === "hero" ? "?" : question.prompt}</div>`
        }
        <div class="prompt-sub">${question.type === "hero" ? `找一找：${question.prompt}` : "Apple 选一个答案"}</div>
      </div>
      <div class="choice-grid ${isImageQuiz ? "three" : ""}">
        ${question.choices
          .map((item) => {
            const content = item.kind === "image" ? `<img src="${item.image}" alt="${item.label}" />` : item.label;
            return `<button class="choice-card ${item.kind || ""}" type="button" aria-label="${item.label}" data-answer="${item.id}">${content}</button>`;
          })
          .join("")}
      </div>
    </section>
  `;
}

function speakCurrentQuestion() {
  if (!quiz) return;
  sayLater(quiz.questions[quiz.index].speak, 260);
}

function answerQuestion(answerId, button) {
  if (!quiz || quiz.answered) return;
  const question = quiz.questions[quiz.index];
  const correct = answerId === question.answerId;
  quiz.answered = true;

  if (correct) {
    button.classList.add("correct");
    quiz.correct += 1;
    state.stars += 1;
    removeWrong(question);
    saveState();
    burstSparkles();
    say(choice([`Apple 答对啦！`, `张宝琦真棒！`, `Apple 的小脑袋亮起来啦！`]));
    setTimeout(nextQuizStep, 1300);
    return;
  }

  button.classList.add("wrong");
  if ("vibrate" in navigator) navigator.vibrate(80);
  say("再看看哦");
  addWrong(question, answerId);
  saveState();
  quiz.answered = false;
}

function nextQuizStep() {
  if (!quiz) return;
  if (quiz.index >= quiz.questions.length - 1) {
    finishQuiz();
    return;
  }
  quiz.index += 1;
  quiz.answered = false;
  render();
  speakCurrentQuestion();
}

function finishQuiz() {
  const finished = quiz;
  state.sessions.push({
    type: finished.type,
    correct: finished.correct,
    total: finished.questions.length,
    timestamp: Date.now(),
  });
  if (finished.correct === finished.questions.length) state.stars += 2;
  saveState();
  quiz = null;
  showReward({
    icon: finished.correct === finished.questions.length ? assets.treasureReward : assets.starBadge,
    title: "Apple 完成啦！",
    detail: `${profile.chineseName} 答对 ${finished.correct}/${finished.questions.length}，收集到 ${finished.correct + (finished.correct === finished.questions.length ? 2 : 0)} 颗星星。`,
  });
  render();
}

function addWrong(question, selectedId) {
  if (!["math", "english"].includes(question.type)) return;
  const found = state.wrongBook.find((item) => item.key === question.prompt);
  if (found) {
    found.misses += 1;
    found.lastSelectedId = selectedId;
    return;
  }
  state.wrongBook.push({
    key: question.prompt,
    type: question.type,
    prompt: question.prompt,
    answerId: question.answerId,
    answerLabel: question.answerLabel,
    selectedId,
    misses: 1,
    question,
  });
}

function removeWrong(question) {
  state.wrongBook = state.wrongBook.filter((item) => item.key !== question.prompt);
}

function showReward({ icon, title, detail }) {
  clearTimeout(rewardTimer);
  rewardIcon.innerHTML = icon.startsWith("./") ? `<img src="${icon}" alt="" />` : icon;
  rewardTitle.textContent = title;
  rewardDetail.textContent = detail;
  reward.hidden = false;
  rewardTimer = setTimeout(() => {
    reward.hidden = true;
  }, 1800);
}

function toggleHabit(id) {
  const today = todayKey();
  state.habits[today] = state.habits[today] || {};
  const wasDone = Boolean(state.habits[today][id]);
  state.habits[today][id] = !wasDone;
  if (!wasDone) {
    state.stars += 1;
    const habit = habits.find((item) => item.id === id);
    say(habit.speak);
    showToast(`Apple 完成了「${habit.title}」`);
  }
  saveState();
  render();
}

function burstSparkles() {
  for (let index = 0; index < 24; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${45 + Math.random() * 10}vw`;
    sparkle.style.top = `${42 + Math.random() * 10}vh`;
    sparkle.style.setProperty("--dx", `${Math.random() * 260 - 130}px`);
    sparkle.style.setProperty("--dy", `${Math.random() * -260 - 40}px`);
    document.body.appendChild(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove());
  }
}

function preloadImages() {
  matchItems.forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });
  heroes.forEach((hero) => {
    hero.images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const audio = new Audio(hero.audio);
    audio.preload = "auto";
    heroAudioCache.set(hero.id, audio);
  });
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.route) {
    route = button.dataset.route;
    quiz = null;
    render();
    return;
  }

  if (button.dataset.action === "home") {
    route = "home";
    quiz = null;
    render();
    return;
  }

  if (button.dataset.action === "toggle-sound") {
    state.settings.sound = !state.settings.sound;
    saveState();
    render();
    return;
  }

  if (button.dataset.action === "quit-quiz") {
    quiz = null;
    render();
    return;
  }

  if (button.dataset.action === "repeat-question") {
    speakCurrentQuestion();
    return;
  }

  if (button.dataset.learningTab) {
    learningTab = button.dataset.learningTab;
    render();
    return;
  }

  if (button.dataset.rounds) {
    state.settings.rounds = Number(button.dataset.rounds);
    saveState();
    render();
    return;
  }

  if (button.dataset.startQuiz) {
    startQuiz(button.dataset.startQuiz);
    return;
  }

  if (button.dataset.answer) {
    answerQuestion(button.dataset.answer, button);
    return;
  }

  if (button.dataset.habit) {
    toggleHabit(button.dataset.habit);
    return;
  }

  if (button.dataset.say) {
    if (button.dataset.heroId) {
      playHeroPreview(button.dataset.heroId);
      return;
    }
    say(button.dataset.say);
  }
});

rewardButton.addEventListener("click", () => {
  reward.hidden = true;
});

preloadImages();
render();
