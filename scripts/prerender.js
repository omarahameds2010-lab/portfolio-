/*
 * Renders the portfolio into index.html so crawlers that do not run
 * JavaScript (link-preview scrapers, AI crawlers, simple fetchers) still
 * see the real content. app.js re-renders the same content at runtime.
 *
 * Usage: node scripts/prerender.js [--check]
 *   --check  exits 1 if index.html is not up to date (writes nothing)
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const indexFile = path.join(root, "index.html");
const dataSource = fs.readFileSync(path.join(root, "data/site.json"), "utf8");
const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");

const TARGETS = [
  "primaryNav", "mobileNav", "home", "about", "work", "case-study", "research",
  "projects", "notes", "certificates", "experience", "skills", "contact", "footer",
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const marker = (id) => ({ start: `<!--snapshot:${id}-->`, end: `<!--/snapshot:${id}-->` });

async function renderSections() {
  const { JSDOM } = require("jsdom");
  const html = fs.readFileSync(indexFile, "utf8");
  const dom = new JSDOM(html, { url: "http://localhost/", runScripts: "outside-only", pretendToBeVisual: true });
  const { window } = dom;

  // The shims app.js expects from a browser that jsdom does not provide.
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.fetch = async () => ({ ok: true, status: 200, json: async () => JSON.parse(dataSource) });

  // Start from the empty shells, not from a previous snapshot.
  for (const id of TARGETS) {
    const element = window.document.getElementById(id);
    if (element) element.innerHTML = "";
  }

  window.eval(appSource);
  await new Promise((resolve) => setTimeout(resolve, 250));

  const sections = {};
  for (const id of TARGETS) sections[id] = window.document.getElementById(id)?.innerHTML ?? "";
  dom.window.close();
  return sections;
}

function inject(html, id, content) {
  const { start, end } = marker(id);
  const pattern = new RegExp(`${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`);
  if (!pattern.test(html)) throw new Error(`missing snapshot markers for #${id} in index.html`);
  return html.replace(pattern, `${start}${content}${end}`);
}

(async () => {
  const sections = await renderSections();
  const normalize = (value) => value.replace(/\r\n/g, "\n");
  const hash = crypto.createHash("sha256").update(normalize(dataSource)).update(normalize(appSource)).digest("hex").slice(0, 16);

  let html = fs.readFileSync(indexFile, "utf8");
  for (const [id, content] of Object.entries(sections)) html = inject(html, id, content);
  html = html.replace(/(<meta name="content-snapshot" content=")[^"]*(")/, `$1${hash}$2`);

  const current = fs.readFileSync(indexFile, "utf8");
  const checkOnly = process.argv.includes("--check");

  if (checkOnly) {
    if (normalize(current) !== normalize(html)) {
      console.error("index.html snapshot is stale - run: node scripts/prerender.js");
      process.exit(1);
    }
    console.log("index.html snapshot is up to date.");
    return;
  }

  if (normalize(current) === normalize(html)) {
    console.log("index.html snapshot is already up to date.");
  } else {
    fs.writeFileSync(indexFile, html);
    console.log(`index.html pre-rendered: ${Object.keys(sections).length} sections, hash ${hash}.`);
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
