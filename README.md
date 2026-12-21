# Youssef Fetyan — Data Engineering & BI Portfolio

Bilingual (English LTR / Arabic RTL), dual-mode (Recruiter & Client), dark-first **Ink-Lapis / Warm-Paper** editorial portfolio built with Next.js App Router, React 19, strict TypeScript, Tailwind CSS v4, `@xyflow/react`, and `recharts`.

Every KPI, count, schema name, and claim rendered on the site carries machine-verifiable provenance enforced by `npm run verify:claims`.

---

## Local Development & Verification

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # runs all 7 quality gates:
                  #   typecheck -> lint -> check:rtl -> check:lines -> verify:claims -> test -> build
```

### Environment Variable (Production SEO)
Set `NEXT_PUBLIC_SITE_URL` in Vercel (e.g. `https://yousseffetyan.dev`) so canonical URLs, `hreflang` alternates, `sitemap.xml`, `robots.txt`, and JSON-LD resolve to your custom domain. When unset, Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used automatically.

---

## How to Add a Project in 2 Minutes

The entire UI — Homepage ledger, Margin Rail previews, 28+ static Chapter pages, `Ctrl+K` Command Palette, `sitemap.xml`, and JSON-LD — is driven dynamically from `src/data/projects/index.ts` with **zero hardcoded project slugs** in components.

1. **Copy the template:**
   Duplicate `src/data/projects/_template.ts` to `src/data/projects/<your-slug>.ts` and fill in the typed `Project` object (`as const satisfies Project`).
   - Pick an interactive `explorer.kind`: `'pipeline' | 'bi-sandbox' | 'concurrency-lab' | 'tech-tabs' | 'none'`.
   - Attach an `evidence` object to every `Metric` (use `{ kind: 'attested', source: '<repo README / benchmark URL>' }` for post-launch projects).
2. **Register the project:**
   Import and append your project to `PROJECTS` in `src/data/projects/index.ts`.
3. **Add external links (optional):**
   Add `repos['<your-slug>']` or `powerBiEmbeds['<your-slug>']` in `src/config/links.ts`. Leaving a value `null` or omitted hides the link cleanly.
4. **Add screenshots (optional):**
   Drop optimized WebP files under `public/images/projects/<your-slug>/` and register dimensions in `src/content/assets.generated.ts`, then reference them in `gallery`.
5. **Verify everything:**
   ```bash
   npm run check
   ```

---

## Optional Future Upgrades

- **Add CV PDF:** Place `public/cv/Youssef-Fetyan-CV.pdf` and set `SITE_LINKS.cv.en` (and/or `.ar`) in `src/config/links.ts`. The Download CV button and `Ctrl+K` command appear automatically.
- **Add Freelance Profiles:** Set `SITE_LINKS.freelance.{upwork,khamsat,nafezly}` in `src/config/links.ts`.
- **Unlock Olist Granular BRL (`R$`) Charts:** Place the 8 raw Olist Kaggle CSVs in `data-sources/olist/` (gitignored) and run `python scripts/data/extract_olist.py`.
