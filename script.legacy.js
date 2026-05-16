const heroes = [
  {
    id: "tiga",
    name: "迪迦",
    images: ["./assets/ultraman/tiga.png"],
    phrase: "谁是迪迦？",
  },
  {
    id: "dyna",
    name: "戴拿",
    images: ["./assets/ultraman/dyna.png"],
    phrase: "谁是戴拿？",
  },
  {
    id: "gaia",
    name: "盖亚",
    images: ["./assets/ultraman/gaia.png"],
    phrase: "谁是盖亚？",
  },
  {
    id: "cosmos",
    name: "高斯",
    images: ["./assets/ultraman/cosmos.png"],
    phrase: "谁是高斯？",
  },
  {
    id: "zero",
    name: "赛罗",
    images: ["./assets/ultraman/zero.png", "./assets/ultraman-extra/zero.png"],
    phrase: "谁是赛罗？",
  },
  {
    id: "ginga",
    name: "银河",
    images: ["./assets/ultraman/ginga.png"],
    phrase: "谁是银河？",
  },
  {
    id: "orb",
    name: "欧布",
    images: ["./assets/ultraman/orb.png", "./assets/ultraman-extra/orb.png"],
    phrase: "谁是欧布？",
  },
  {
    id: "geed",
    name: "捷德",
    images: ["./assets/ultraman/geed.png", "./assets/ultraman-extra/ceed.png"],
    phrase: "谁是捷德？",
  },
  {
    id: "taiga",
    name: "泰迦",
    images: ["./assets/ultraman/taiga.png"],
    phrase: "谁是泰迦？",
  },
  {
    id: "z",
    name: "泽塔",
    images: ["./assets/ultraman/z.png", "./assets/ultraman-extra/z.png"],
    phrase: "谁是泽塔？",
  },
  {
    id: "trigger",
    name: "特利迦",
    images: ["./assets/ultraman/trigger.png"],
    phrase: "谁是特利迦？",
  },
  {
    id: "decker",
    name: "德凯",
    images: ["./assets/ultraman/decker.png"],
    phrase: "谁是德凯？",
  },
  {
    id: "nice",
    name: "纳伊斯",
    images: ["./assets/ultraman-extra/nice.png"],
    phrase: "谁是纳伊斯？",
  },
  {
    id: "neos",
    name: "奈欧斯",
    images: ["./assets/ultraman-extra/neos.png"],
    phrase: "谁是奈欧斯？",
  },
  {
    id: "seven-21",
    name: "赛文21",
    images: ["./assets/ultraman-extra/seven-21.png"],
    phrase: "谁是赛文二十一？",
  },
  {
    id: "max",
    name: "麦克斯",
    images: ["./assets/ultraman-extra/max.png"],
    phrase: "谁是麦克斯？",
  },
  {
    id: "xenon",
    name: "杰诺",
    images: ["./assets/ultraman-extra/xenon.png"],
    phrase: "谁是杰诺？",
  },
  {
    id: "mebius",
    name: "梦比优斯",
    images: ["./assets/ultraman-extra/mebius.png"],
    phrase: "谁是梦比优斯？",
  },
  {
    id: "hikari",
    name: "希卡利",
    images: ["./assets/ultraman-extra/hikari.png"],
    phrase: "谁是希卡利？",
  },
  {
    id: "saga",
    name: "赛迦",
    images: ["./assets/ultraman-extra/saga.png"],
    phrase: "谁是赛迦？",
  },
  {
    id: "victory",
    name: "维克特利",
    images: ["./assets/ultraman-extra/victory.png"],
    phrase: "谁是维克特利？",
  },
  {
    id: "ribut",
    name: "利布特",
    images: ["./assets/ultraman-extra/ribut.png"],
    phrase: "谁是利布特？",
  },
  {
    id: "x",
    name: "艾克斯",
    images: ["./assets/ultraman-extra/x.png"],
    phrase: "谁是艾克斯？",
  },
  {
    id: "rosso",
    name: "罗索",
    images: ["./assets/ultraman-extra/rosso.png"],
    phrase: "谁是罗索？",
  },
  {
    id: "blu",
    name: "布鲁",
    images: ["./assets/ultraman-extra/blu.png"],
    phrase: "谁是布鲁？",
  },
  {
    id: "ruebe",
    name: "罗布",
    images: ["./assets/ultraman-extra/ruebe.png"],
    phrase: "谁是罗布？",
  },
  {
    id: "grigio",
    name: "格丽乔",
    images: ["./assets/ultraman-extra/grigio.png"],
    phrase: "谁是格丽乔？",
  },
  {
    id: "groob",
    name: "格罗布",
    images: ["./assets/ultraman-extra/groob.png"],
    phrase: "谁是格罗布？",
  },
  {
    id: "tregear",
    name: "托雷基亚",
    images: ["./assets/ultraman-extra/treguar.png"],
    phrase: "谁是托雷基亚？",
  },
  {
    id: "belial",
    name: "贝利亚",
    images: ["./assets/ultraman-extra/belial.png"],
    phrase: "谁是贝利亚？",
  },
  {
    id: "glitter-tiga",
    name: "闪耀迪迦",
    images: ["./assets/ultraman-extra/glitter-tiga.png"],
    phrase: "谁是闪耀迪迦？",
  },
  {
    id: "dark-ultraman",
    name: "黑暗初代",
    images: ["./assets/ultraman-extra/dark-ultraman.png"],
    phrase: "谁是黑暗初代？",
  },
  {
    id: "ginga-victory",
    name: "银河维克特利",
    images: ["./assets/ultraman-extra/ginga-victory.png"],
    phrase: "谁是银河维克特利？",
  },
];

const totalRounds = 5;
let round = 1;
let target = heroes[0];
let answered = false;
let heroQueue = [];

const prompt = document.querySelector("#prompt");
const choices = document.querySelector("#choices");
const reward = document.querySelector("#reward");
const rewardText = document.querySelector("#rewardText");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const soundButton = document.querySelector("#soundButton");
const roundNow = document.querySelector("#roundNow");
const roundTotal = document.querySelector("#roundTotal");
const albumToggle = document.querySelector("#albumToggle");
const albumGrid = document.querySelector("#albumGrid");

roundTotal.textContent = totalRounds;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function preloadImages() {
  heroes.forEach((hero) => {
    hero.images.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  });
}

function pickHeroImage(hero) {
  return hero.images[Math.floor(Math.random() * hero.images.length)];
}

function nextTarget() {
  if (heroQueue.length === 0) {
    heroQueue = shuffle(heroes);
  }
  return heroQueue.shift();
}

function say(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

function pickRound() {
  if (typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  answered = false;
  target = nextTarget();
  const wrong = shuffle(heroes.filter((hero) => hero.id !== target.id)).slice(0, 2);
  const options = shuffle([target, ...wrong]).map((hero) => ({
    hero,
    image: pickHeroImage(hero),
  }));

  roundNow.textContent = round;
  prompt.textContent = `找一找：谁是${target.name}？`;

  choices.replaceChildren();
  options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "choice-card";
    button.type = "button";
    button.setAttribute("aria-label", option.hero.name);
    button.innerHTML = `<img src="${option.image}" alt="${option.hero.name}" />`;
    button.addEventListener("click", () => chooseHero(option.hero, button));
    choices.appendChild(button);
  });

  setTimeout(() => say(target.phrase), 250);
}

function chooseHero(hero, button) {
  if (answered) return;

  if (hero.id === target.id) {
    answered = true;
    button.classList.add("correct");
    burstSparkles();
    say("答对啦，太棒啦！");
    setTimeout(showReward, 520);
    return;
  }

  button.classList.remove("wrong");
  void button.offsetWidth;
  button.classList.add("wrong");
  if ("vibrate" in navigator) navigator.vibrate(80);
  say("再看看哦");
}

function showReward() {
  const finished = round >= totalRounds;
  rewardText.textContent = finished ? "收集到光之徽章啦！" : "太棒啦！";
  nextButton.textContent = finished ? "再玩一次" : "继续";
  reward.hidden = false;
  if (!finished) {
    setTimeout(nextRound, 1100);
  }
}

function nextRound() {
  reward.hidden = true;
  if (round >= totalRounds) {
    round = 1;
  } else {
    round += 1;
  }
  pickRound();
}

function restart() {
  round = 1;
  reward.hidden = true;
  pickRound();
}

function burstSparkles() {
  for (let index = 0; index < 26; index += 1) {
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

function buildAlbum() {
  albumGrid.replaceChildren();
  heroes.forEach((hero) => {
    const button = document.createElement("button");
    button.className = "album-card";
    button.type = "button";
    button.setAttribute("aria-label", hero.name);
    button.innerHTML = `<img src="${hero.images[0]}" alt="${hero.name}" />`;
    button.addEventListener("click", () => say(hero.name));
    albumGrid.appendChild(button);
  });
}

nextButton.addEventListener("click", nextRound);
restartButton.addEventListener("click", restart);
soundButton.addEventListener("click", () => say(target.phrase));
albumToggle.addEventListener("click", () => {
  albumGrid.hidden = !albumGrid.hidden;
});

buildAlbum();
preloadImages();
pickRound();
