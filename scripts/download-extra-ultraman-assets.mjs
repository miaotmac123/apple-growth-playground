import fs from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("assets/ultraman-extra");
const mapPath = path.resolve("deepseek-name-map.json");

function parseDeepSeekContent(raw) {
  const match = raw.match(/```json\s*([\s\S]*?)\s*```/);
  return JSON.parse(match ? match[1] : raw);
}

function normalizeId(id) {
  return id
    .replace(/^ultraman-/, "")
    .replace(/^ultra/, "")
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function api(params) {
  const url = new URL("https://ultra.fandom.com/api.php");
  Object.entries({ format: "json", ...params }).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function findTitle(queries) {
  for (const query of queries) {
    const result = await api({
      action: "query",
      list: "search",
      srsearch: query,
      srlimit: "3",
    });
    const title = result.query?.search?.[0]?.title;
    if (title) return title;
  }
  return null;
}

async function getImage(title) {
  const result = await api({
    action: "query",
    titles: title,
    prop: "pageimages",
    pithumbsize: "900",
  });
  const page = Object.values(result.query?.pages ?? {})[0];
  if (!page?.thumbnail?.source) return null;
  return {
    title: page.title,
    sourcePage: `https://ultra.fandom.com/wiki/${encodeURIComponent(page.title.replaceAll(" ", "_"))}`,
    sourceImage: page.thumbnail.source,
  };
}

async function download(url, filePath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  await fs.writeFile(filePath, Buffer.from(await response.arrayBuffer()));
}

await fs.mkdir(outDir, { recursive: true });

const deepseek = JSON.parse(await fs.readFile(mapPath, "utf8"));
const mapped = parseDeepSeekContent(deepseek.content);
const sources = [];

for (const item of mapped) {
  const id = normalizeId(item.id);
  const title = await findTitle(item.fandomQueries ?? [item.en, item.zh]);
  if (!title) {
    console.log(`MISS title: ${item.zh}`);
    continue;
  }
  const image = await getImage(title);
  if (!image) {
    console.log(`MISS image: ${item.zh} -> ${title}`);
    continue;
  }
  const file = `${id}.png`;
  await download(image.sourceImage, path.join(outDir, file));
  sources.push({
    id,
    zh: item.zh.replace(/奥特曼$/, ""),
    fullName: item.zh,
    en: item.en,
    file: `./assets/ultraman-extra/${file}`,
    title: image.title,
    sourcePage: image.sourcePage,
    sourceImage: image.sourceImage,
  });
  console.log(`OK ${item.zh} -> ${image.title}`);
}

await fs.writeFile(path.join(outDir, "sources.json"), `${JSON.stringify(sources, null, 2)}\n`);
console.log(`Saved ${sources.length} extra images.`);
