/* Validates data/site.json, nav targets, local asset references, and the SEO files. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const errors = [];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

let data;
try {
  data = JSON.parse(read("data/site.json"));
} catch (error) {
  console.error(`data/site.json is not valid JSON: ${error.message}`);
  process.exit(1);
}

const required = ["meta", "nav", "hero", "marquee", "about", "flagship", "caseStudy", "research", "projects", "certificates", "experience", "skills", "languages", "events", "contact", "footer"];
for (const key of required) {
  if (!(key in data)) errors.push(`site.json is missing the "${key}" section`);
}

const html = read("index.html");
for (const item of data.nav || []) {
  if (!html.includes(`id="${item.id}"`)) errors.push(`nav target #${item.id} has no matching section in index.html`);
}

const strings = [];
(function walk(value) {
  if (typeof value === "string") strings.push(value);
  else if (Array.isArray(value)) value.forEach(walk);
  else if (value && typeof value === "object") Object.values(value).forEach(walk);
})(data);

const localRefs = [...new Set(strings.filter((value) => /^(images|assets)\/[^\s]+$/.test(value)))];
for (const ref of localRefs) {
  if (!fs.existsSync(path.join(root, ref))) errors.push(`missing local file referenced by site.json: ${ref}`);
}

for (const file of ["sitemap.xml", "robots.txt", "llms.txt", "llms-full.txt"]) {
  if (!fs.existsSync(path.join(root, file))) errors.push(`${file} is missing from the site root`);
}
if (fs.existsSync(path.join(root, "robots.txt")) && !read("robots.txt").includes("Sitemap: https://omarahameds2010-lab.github.io/portfolio-/sitemap.xml")) {
  errors.push("robots.txt does not point at the sitemap");
}

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!jsonLd) errors.push("index.html has no JSON-LD block");
else {
  try {
    JSON.parse(jsonLd[1]);
  } catch (error) {
    errors.push(`index.html JSON-LD is not valid JSON: ${error.message}`);
  }
}

const expectedSnapshot = crypto.createHash("sha256").update(read("data/site.json").replace(/\r\n/g, "\n")).update(read("app.js").replace(/\r\n/g, "\n")).digest("hex").slice(0, 16);
const snapshot = html.match(/<meta name="content-snapshot" content="([^"]*)"/);
if (!snapshot) errors.push("index.html has no content-snapshot meta - run node scripts/prerender.js");
else if (snapshot[1] !== expectedSnapshot) {
  errors.push(`index.html pre-rendered snapshot is stale (${snapshot[1] || "empty"} != ${expectedSnapshot}) - run node scripts/prerender.js`);
}

const certificateCount = data.certificates?.items?.length || 0;
if (!certificateCount) errors.push("certificates.items is empty");
if (data.hero?.stats?.some((stat) => stat.compute && stat.value !== "auto")) {
  errors.push('hero stats with a "compute" field must use "value": "auto"');
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}
console.log(`site.json OK: ${certificateCount} certificates, ${localRefs.length} local asset references, ${data.nav.length} nav targets, sitemap + robots present.`);
