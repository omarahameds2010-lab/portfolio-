# Omar Ahmed - portfolio

Single-page portfolio, deployed with GitHub Pages from `main`.

Live: https://omarahameds2010-lab.github.io/portfolio-/

## Stack

No build step, no dependencies:

- `index.html` - semantic shell
- `styles.css` - design system (black / gold / cyan, Syne + Instrument Serif + Cairo)
- `app.js` - renders everything from `data/site.json`
- `data/site.json` - all content: profile, hero, SANAD case study, projects, certificates, experience, skills, contact
- `data/facts.md` - every number on the site and where it comes from
- `docs/ROADMAP.md` - next iterations
- `sitemap.xml` + `robots.txt` - SEO files served by GitHub Pages
- `llms.txt` + `llms-full.txt` - Markdown summaries for AI crawlers and assistants
- `googlebe907ca81b51bcd4.html` - Google Search Console verification file (do not rename)

## Update content

Edit `data/site.json` only. Examples:

- Add a certificate: append an object to `certificates.items` (`title`, `issuer`, `date`, `cats`, `credential`, `verify`, `image`). Put the image in `images/certificates/`.
- Add a project: append to `projects.archive` (`name`, `desc`, `tags`, `cats`, `mark`, `url`).
- Turn on Research: set `research.enabled` to `true` and fill the real links.

Check afterward:

```powershell
node scripts/check-site.js
```

## Checks (CI)

`.github/workflows/ci.yml` runs on every push and pull request:

- `node scripts/check-site.js` - validates `data/site.json`, that every nav id has a matching section, that every local image/PDF reference exists, and that `sitemap.xml` + `robots.txt` are present.
- `node --check app.js` - JavaScript syntax.
- `node scripts/check-links.js` - checks every external link (hosts that block automated checkers, such as LinkedIn, are warnings rather than failures).

Run them locally before pushing:

```powershell
node scripts/check-site.js
node scripts/check-links.js
```

## Run locally

`app.js` fetches `data/site.json`, so open it over HTTP, not `file://`:

```powershell
node -e "const h=require('http'),f=require('fs'),p=require('path');h.createServer((q,s)=>{let u=q.url==='/'?'/index.html':q.url.split('?')[0];f.readFile(p.join('.',u),(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'Content-Type':{'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'}[p.extname(u)]||'application/octet-stream'});s.end(d)})}).listen(8080,()=>console.log('http://localhost:8080'))"
```

Then open http://localhost:8080.

## Deploy

GitHub Pages serves `main` as-is (`.nojekyll` is present). Merge the branch and it goes live.
