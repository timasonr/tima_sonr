<a href="https://timasonr.github.io/tima_sonr/en/"><img src="https://raw.githubusercontent.com/TimaSonr/timasonr/main/assets/header.svg" width="100%" alt="TimaSonr — I increase conversions and sales through websites, MVPs and automation"></a>

**[Open the site →](https://timasonr.github.io/tima_sonr/en/)** &nbsp;·&nbsp; [RU](https://timasonr.github.io/tima_sonr/ru/)

Source of my personal site: services, cases, process, FAQ and contacts on one page. The design is built like a printed poster: vermilion, black ink and newsprint, one heavy condensed typeface, flat shapes instead of icons.

## Stack

Next.js 16 with static export · React · TypeScript · GitHub Pages via Actions

Three languages: English, Russian, Serbian. All texts are in `src/i18n/messages`, contacts and stack in `src/data/site.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000/en
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm run build` → `out/` → GitHub Pages. The workflow sets `basePath` through `NEXT_PUBLIC_BASE_PATH`; leave it empty for a custom domain.

Check a Pages build locally:

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/tima_sonr'; npm run build   # output in out/
```

---

Have a task? [Telegram](https://t.me/tima_sonr) · [WhatsApp](https://wa.me/message/EFIOKYWDKIGPM1) · [sonrtima@gmail.com](mailto:sonrtima@gmail.com)
