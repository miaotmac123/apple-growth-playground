import fs from "node:fs";

function readEnv(path) {
  return Object.fromEntries(
    fs
      .readFileSync(path, "utf8")
      .split(/\n/)
      .filter((line) => /^[A-Z_]+=/.test(line))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index), line.slice(index + 1)];
      }),
  );
}

const names = [
  "纳伊斯奥特曼",
  "奈欧斯奥特曼",
  "赛文21奥特曼",
  "高斯奥特曼",
  "杰斯提斯奥特曼",
  "雷杰多奥特曼",
  "奈克赛斯奥特曼",
  "麦克斯奥特曼",
  "杰诺奥特曼",
  "梦比优斯奥特曼",
  "希卡利奥特曼",
  "赛罗奥特曼",
  "赛迦奥特曼",
  "银河奥特曼",
  "维克特利奥特曼",
  "利布特奥特曼",
  "艾克斯奥特曼",
  "欧布奥特曼",
  "捷德奥特曼",
  "罗索奥特曼",
  "布鲁奥特曼",
  "罗布奥特曼",
  "格丽乔奥特曼",
  "格罗布奥特曼",
  "托雷基亚奥特曼",
  "希卡利奥特曼",
  "赛文X奥特曼",
  "贝利亚奥特曼",
  "泽塔奥特曼",
  "闪耀迪迦",
  "黑暗初代",
  "黑暗艾克斯",
  "银河维克特利奥特曼",
];

const env = readEnv("../xhs-hotspot-poster/.env.local");
const response = await fetch("https://api.deepseek.com/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${env.DEEPSEEK_API_KEY}`,
  },
  body: JSON.stringify({
    model: env.DEEPSEEK_MODEL || "deepseek-chat",
    messages: [
      {
        role: "system",
        content:
          "You map Chinese Ultraman names to English Ultraman Wiki/Fandom search titles. Return strict JSON only.",
      },
      {
        role: "user",
        content:
          "For each Chinese name, output {id, zh, en, fandomQueries}. id must be lowercase kebab-case ASCII. fandomQueries should contain 2-4 likely Ultra Wiki search/page titles, most likely first. Preserve variant names when possible. Names:\n" +
          names.join("\n"),
      },
    ],
    temperature: 0.1,
  }),
});

const json = await response.json();
const output = {
  status: response.status,
  model: json.model,
  usage: json.usage,
  content: json.choices?.[0]?.message?.content ?? json,
};

fs.writeFileSync("deepseek-name-map.json", `${JSON.stringify(output, null, 2)}\n`);
console.log(JSON.stringify(output, null, 2));
