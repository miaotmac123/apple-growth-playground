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

const env = readEnv("../xhs-hotspot-poster/.env.local");
const files = ["index.html", "styles.css", "script.js"]
  .map((file) => {
    const content = fs.readFileSync(file, "utf8");
    return `${file}\n${content}`;
  })
  .join("\n\n---\n\n");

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
          "You are a frontend code reviewer. Return concise JSON only with keys issues(array), improvements(array), verdict(string).",
      },
      {
        role: "user",
        content:
          "Review this offline toddler picture-first web game. Focus on bugs, mobile usability, image loading, and toddler interaction.\n\n" +
          files,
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

fs.writeFileSync("deepseek-review.json", `${JSON.stringify(output, null, 2)}\n`);
console.log(JSON.stringify(output, null, 2));
