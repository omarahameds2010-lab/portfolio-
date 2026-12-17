/* Checks every external link in data/site.json and index.html. */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const urls = new Set();

// Preconnect hints are origins, not pages - fetching them returns 404 by design.
const SKIP = new Set(["https://fonts.googleapis.com", "https://fonts.gstatic.com"]);

function collect(value) {
  if (typeof value === "string") {
    for (const match of value.matchAll(/https?:\/\/[^\s"'<>)]+/g)) {
      const url = match[0].replace(/[.,;]+$/, "");
      if (!SKIP.has(url)) urls.add(url);
    }
  } else if (Array.isArray(value)) {
    value.forEach(collect);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(collect);
  }
}

collect(JSON.parse(fs.readFileSync(path.join(root, "data/site.json"), "utf8")));
collect(fs.readFileSync(path.join(root, "index.html"), "utf8"));

// Some hosts block automated checkers instead of returning the real page.
const WARN_STATUS = new Set([401, 403, 405, 429, 999]);
const TIMEOUT_MS = 20000;
const UA = "Mozilla/5.0 (compatible; OmarPortfolioLinkCheck/1.0; +https://omarahameds2010-lab.github.io/portfolio-/)";

async function check(url) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const options = { redirect: "follow", headers: { "user-agent": UA }, signal: AbortSignal.timeout(TIMEOUT_MS) };
      let response = await fetch(url, { ...options, method: "HEAD" });
      if (response.status === 405 || response.status === 501) {
        response = await fetch(url, { ...options, method: "GET" });
      }
      if (response.status >= 500 && attempt < 3) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 3000));
        continue;
      }
      return { url, status: response.status };
    } catch (error) {
      if (attempt === 3) return { url, status: 0, error: error.message };
      await new Promise((resolve) => setTimeout(resolve, attempt * 3000));
    }
  }
}

(async () => {
  const list = [...urls].sort();
  console.log(`Checking ${list.length} external links...`);
  const results = [];
  for (const url of list) {
    const result = await check(url);
    results.push(result);
    console.log(`${String(result.status || "ERR").padStart(3)}  ${url}`);
  }
  const warned = results.filter((result) => WARN_STATUS.has(result.status));
  const failed = results.filter((result) => result.status === 0 || (result.status >= 400 && !WARN_STATUS.has(result.status)));
  if (warned.length) console.log(`\n${warned.length} link(s) blocked the checker (auth or rate limit) - not counted as failures.`);
  if (failed.length) {
    console.error(`\n${failed.length} link(s) failed:`);
    failed.forEach((result) => console.error(`- ${result.url} (${result.status || result.error})`));
    process.exit(1);
  }
  console.log(`\nAll ${list.length} links reachable.`);
})();
