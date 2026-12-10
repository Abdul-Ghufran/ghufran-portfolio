# Abdul Ghufran — portfolio

React 19 + Vite + TypeScript, Three.js (React Three Fiber) for the particle core, GSAP + ScrollTrigger + Lenis for motion, Matter.js for the skills playground.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

## Edit content

Everything you see (projects, experience, skills, certifications, links) lives in `src/data/profile.ts`.
The AI assistant reads the same file, so its answers update automatically.

## Deploy to Vercel (free)

1. **Put the code on GitHub.** In this folder:

   ```powershell
   git init
   git add .
   git commit -m "Portfolio"
   gh repo create ghufran-portfolio --public --source . --push
   ```

   (No `gh`? Create an empty repo on github.com, then `git remote add origin <url>` and `git push -u origin main`.)

2. **Import it on Vercel.** Go to https://vercel.com, sign in with GitHub (Hobby plan is free), click **Add New → Project**, pick `ghufran-portfolio` and press **Deploy**. Vercel detects Vite automatically (build `npm run build`, output `dist`).

3. **Turn on the real AI assistant (optional, free).**
   - Create a free key at https://console.groq.com/keys.
   - In Vercel: **Project → Settings → Environment Variables**, add `GROQ_API_KEY` = your key (all environments).
   - **Deployments → … → Redeploy.**
   Without a key the assistant still works, answering from the portfolio data in the browser.

4. **Custom address (optional).** Project → Settings → Domains. You can rename the free one to something like `abdulghufran.vercel.app` if it is available.

Every `git push` to `main` redeploys automatically.
