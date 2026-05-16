import fs from "node:fs/promises";
import path from "node:path";

const characters = [
  { id: "tiga", zh: "迪迦", query: "Ultraman Tiga (character)" },
  { id: "dyna", zh: "戴拿", query: "Ultraman Dyna (character)" },
  {
    id: "gaia",
    zh: "盖亚",
    query: "Ultraman Gaia (character)",
    imageUrl: "https://static.wikia.nocookie.net/ultra/images/6/65/Ultraman_Gaia.png/revision/latest?cb=20190926164202",
    title: "File:Ultraman Gaia.png",
    pageUrl: "https://ultra.fandom.com/wiki/File:Ultraman_Gaia.png",
  },
  { id: "cosmos", zh: "高斯", query: "Ultraman Cosmos (character)" },
  { id: "zero", zh: "赛罗", query: "Ultraman Zero" },
  { id: "ginga", zh: "银河", query: "Ultraman Ginga (character)" },
  { id: "orb", zh: "欧布", query: "Ultraman Orb (character)" },
  { id: "geed", zh: "捷德", query: "Ultraman Geed (character)" },
  { id: "taiga", zh: "泰迦", query: "Ultraman Taiga (character)" },
  { id: "z", zh: "泽塔", query: "Ultraman Z (character)" },
  {
    id: "trigger",
    zh: "特利迦",
    query: "Ultraman Trigger",
    imageUrl: "https://static.wikia.nocookie.net/ultra/images/0/0e/Trigger_Full.png/revision/latest/scale-to-width-down/387?cb=20210721014344",
    title: "Ultraman Trigger",
    pageUrl: "https://ultra.fandom.com/wiki/Ultraman_Trigger",
  },
  { id: "decker", zh: "德凯", query: "Ultraman Decker (character)" },
];

const outputDir = path.resolve("assets/ultraman");
const sourcesPath = path.join(outputDir, "sources.json");

async function api(params) {
  const url = new URL("https://ultra.fandom.com/api.php");
  Object.entries({ format: "json", ...params }).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function resolveTitle(query) {
  const searched = await api({
    action: "query",
    list: "search",
    srsearch: query,
    srlimit: "1",
  });
  const title = searched.query?.search?.[0]?.title;
  if (!title) throw new Error(`No page found for ${query}`);
  return title;
}

async function getPageImage(title) {
  const page = await api({
    action: "query",
    titles: title,
    prop: "pageimages",
    pithumbsize: "900",
  });
  const pages = Object.values(page.query?.pages ?? {});
  const first = pages[0];
  if (!first?.thumbnail?.source) throw new Error(`No page image for ${title}`);
  return {
    title: first.title,
    imageUrl: first.thumbnail.source,
    pageUrl: `https://ultra.fandom.com/wiki/${encodeURIComponent(first.title.replaceAll(" ", "_"))}`,
  };
}

async function downloadImage(url, targetPath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(targetPath, buffer);
}

await fs.mkdir(outputDir, { recursive: true });

const sources = [];
for (const character of characters) {
  console.log(`Downloading ${character.zh}...`);
  const image = character.imageUrl
    ? {
        title: character.title,
        imageUrl: character.imageUrl,
        pageUrl: character.pageUrl,
      }
    : await getPageImage(await resolveTitle(character.query));
  const file = `${character.id}.png`;
  await downloadImage(image.imageUrl, path.join(outputDir, file));
  sources.push({
    ...character,
    title: image.title,
    file: `./assets/ultraman/${file}`,
    sourcePage: image.pageUrl,
    sourceImage: image.imageUrl,
  });
}

await fs.writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);
console.log(`Saved ${sources.length} images to ${outputDir}`);
