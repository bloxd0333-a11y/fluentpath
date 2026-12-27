# Putting FluentPath online

FluentPath can go online in two ways. Both install to a phone's home screen as an app
(Android: Chrome menu > "Install app"; iPhone: Safari Share > "Add to Home Screen").

| | Full app (Next.js on Vercel) | Static website (`dist-web/`) |
|---|---|---|
| Lessons, XP, streaks, shop, practice | Yes | Yes |
| Works offline after first visit | Pages you have opened | Whole app |
| AI tutor | Yes, with `ANTHROPIC_API_KEY` | No (shows "not connected") |
| Sign-in and cloud sync | Yes, with Supabase keys | Yes, with Supabase keys (`.env.production`) |
| Hosting | Vercel (free Hobby plan is enough) | Any static host: Vercel, Netlify, Cloudflare Pages, GitHub Pages |

## Option A: full app on Vercel (recommended)

Steps only the owner can do (they need your accounts):

1. **GitHub:** create an empty repository, for example `fluentpath` (private is fine).
   Push this code to it: `git remote add origin https://github.com/<you>/fluentpath.git && git push -u origin main`.
   (Or attach the repository to this Claude project and Claude pushes it.)
2. **Vercel:** sign in at vercel.com with GitHub, choose *Add New > Project*, import the repository.
   Framework is detected as Next.js; keep the defaults (`npm run build`).
3. **Environment variables** (Vercel > Project > Settings > Environment Variables), all optional:
   - `ANTHROPIC_API_KEY`: turns on the AI tutor. `ANTHROPIC_MODEL` defaults to `claude-sonnet-5-5`.
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`: turn on sign-in and cloud sync.
     First run the files in `supabase/migrations/` and then `supabase/seed.sql` (regenerate it with `npm run seed:sql`) in the Supabase SQL editor.
4. Deploy. Vercel gives a `https://<name>.vercel.app` address; a custom domain can be added under *Domains*.

Without step 3 the site still works fully in guest mode, with progress saved in the browser.

## Option B: static website

```
npm run build:web      # writes dist-web/
```

The live site is GitHub Pages (`gh-pages` branch): publish with `scripts/deploy-web.sh "what changed"`,
which also keeps the recorded lesson audio. Other hosts need the `audio/` folder from that branch too.

Upload the contents of `dist-web/` to any static host. The quickest, with no Git:
Netlify Drop (app.netlify.com/drop) or Cloudflare Pages *Upload assets*. A ready-built copy is
`fluentpath-website.zip` in the project files.

## Install check (done on 2026-12-18)

Both builds were checked in headless Chrome: the manifest has no errors, Chrome reports no
installability errors, the service worker takes control, and the home page loads with the
network switched off.

## Native store apps

Not built. The PWA covers installing on both phones. Wrapping it for the App Store / Play Store
(for example with Capacitor) needs an Apple Developer account ($99/year) and a Google Play
developer account ($25 once), plus store review.
