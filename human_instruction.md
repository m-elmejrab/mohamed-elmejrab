# Step-by-Step Guide: Testing, Publishing & Migrating to `mohamed-elmejrab.com`

This guide walks you through everything you need to do—from testing your new **Astro** portfolio safely on your own computer to buying **`mohamed-elmejrab.com`**, setting up **anti-spam email forwarding**, and cutting over without losing your old website.

> **Your Safety Net Is Already Created**
> - Your original website is untouched on the `main` branch and also frozen on a permanent backup branch (`backup/legacy-html`) and tag (`v1.0-legacy`).
> - All new Astro code lives safely on the `feat/astro-portfolio` branch until **you** decide to publish it.

---

## Part 1: Test the New Portfolio Locally on Your Computer

Before changing anything online, preview the new website privately in your own browser.

### 1. Open PowerShell in Your Project Folder
1. Press `Win + R`, type `powershell`, and press **Enter**.
2. Go to your repository folder by running:
   ```powershell
   cd "D:\Personal\Portfolio\25-07 Github Based Portfolio\mohamed-elmejrab"
   ```
3. Confirm you are on the new branch (`feat/astro-portfolio`):
   ```powershell
   git status
   ```
   You should see `On branch feat/astro-portfolio`.

### 2. Note About Running `npm` on Windows
On your machine, Windows PowerShell blocks `npm` scripts by default (`npm.ps1 cannot be loaded`). You have two easy options:
- **Option A (Simplest — no system change):** Always type `npm.cmd` instead of `npm` (shown in the commands below).
- **Option B (Optional one-time fix):** Run this once in PowerShell to allow `npm` normally:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

### 3. Start the Local Development Server
Run:
```powershell
npm.cmd run dev
```
After a few seconds, PowerShell will display:
`Local http://localhost:4321/`

1. Hold **Ctrl** and click `http://localhost:4321/`, or open Chrome/Edge and type `http://localhost:4321/` in the address bar.
2. **Things to check in your browser:**
   - **Hero & Navigation:** Check the mixed headline, badges, and top menu links (`Home`, `About`, `Work`, `PhD Research`, `Contact`).
   - **Project Filters:** Click `All Projects`, `Game Development`, `TV & Media`, and `Color Grading` to verify cards filter smoothly.
   - **Case Studies:** Click any project card (e.g., *Tra Tani*, *Marionette*, *ASTRU*, *Masaha*) to open its dedicated page (`/projects/tra-tani`, etc.), test the **Video Preview** play button, and check store/watch links.
   - **PhD Research Section:** Review the UCA PhD research spotlight section.
   - **Email Button (Anti-Spam):** In the Contact section at the bottom, click **Send Email** (it should open your email app addressed to `mohamed.elmejrab@gmail.com`).
   - **Mobile View:** Press `F12` in Chrome/Edge → click the small **phone/tablet icon** (top-left of DevTools) → verify the mobile hamburger menu opens and closes cleanly.
3. When done testing, go back to PowerShell and press **`Ctrl + C`** to stop the server.

### 4. Test the Exact Production Build (What Visitors Will Actually See)
Run:
```powershell
npm.cmd run build
npm.cmd run preview
```
Open `http://localhost:4321/` again and click through a few pages. Press **`Ctrl + C`** in PowerShell when finished.

---

## Part 2: Push Your Backup & Feature Branch to GitHub (Still Safe — Live Site Unchanged)

Pushing `backup/legacy-html` and `feat/astro-portfolio` stores everything safely on GitHub **without changing your live site** on `main`.

1. In PowerShell inside the repo folder, push the backup branch, backup tag, and Astro branch:
   ```powershell
   git push origin backup/legacy-html
   git push origin v1.0-legacy
   git push -u origin feat/astro-portfolio
   ```
2. *(If GitHub asks you to sign in, follow the browser login prompt.)*
3. Visit `https://github.com/m-elmejrab/mohamed-elmejrab` and verify under the branch dropdown that `main`, `backup/legacy-html`, and `feat/astro-portfolio` all exist.

---

## Part 3: Buy `mohamed-elmejrab.com` & Set Up Cloudflare (Recommended Flow)

### Option A: Buy Directly on Cloudflare Registrar (~$11.17/yr — Easiest All-in-One)
1. Create a free account at **[dash.cloudflare.com](https://dash.cloudflare.com)**.
2. In the left sidebar, go to **Domain Registration → Register Domains**.
3. Search for **`mohamed-elmejrab.com`**.
4. If available, complete checkout (~$11.17/yr + local VAT if applicable; WHOIS privacy is automatically included for free).
5. **Security must-do:** Go to **Manage Account → My Profile → Authentication** and enable **Two-Factor Authentication (2FA)** using an authenticator app (not SMS).

### Option B: Buy on Spaceship (~$10.18/yr — Lowest Price) & Point DNS to Free Cloudflare
1. Go to **[spaceship.com](https://www.spaceship.com)**, search **`mohamed-elmejrab.com`**, and purchase (decline any paid hosting/email upsells in the cart; WHOIS privacy is free).
2. Enable **2FA** and **Transfer Lock** in Spaceship.
3. Add `mohamed-elmejrab.com` to a free Cloudflare account (**Add a Site → Free Plan**). Cloudflare will give you 2 nameservers (e.g., `ada.ns.cloudflare.com`, `bob.ns.cloudflare.com`).
4. Paste those 2 nameservers into Spaceship's **Nameservers** settings for your domain.

---

## Part 4: Configure DNS, Security & Email Forwarding in Cloudflare

Once `mohamed-elmejrab.com` is active in your Cloudflare dashboard:

### 1. Point Your Domain to GitHub Pages (DNS Records)
Go to **DNS → Records** in Cloudflare and add these **9 records** (if any old `@` or `www` records exist, delete them first):

| Type | Name | Content / Target | Proxy Status |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` | **DNS only** (Grey cloud) |
| `A` | `@` | `185.199.109.153` | **DNS only** (Grey cloud) |
| `A` | `@` | `185.199.110.153` | **DNS only** (Grey cloud) |
| `A` | `@` | `185.199.111.153` | **DNS only** (Grey cloud) |
| `AAAA` | `@` | `2606:50c0:8000::153` | **DNS only** (Grey cloud) |
| `AAAA` | `@` | `2606:50c0:8001::153` | **DNS only** (Grey cloud) |
| `AAAA` | `@` | `2606:50c0:8002::153` | **DNS only** (Grey cloud) |
| `AAAA` | `@` | `2606:50c0:8003::153` | **DNS only** (Grey cloud) |
| `CNAME` | `www` | `m-elmejrab.github.io` | **DNS only** (Grey cloud) |

> **Important:** Keep all 9 records as **DNS only (Grey cloud)** initially so GitHub can issue your free HTTPS certificate.

### 2. Verify Your Domain on GitHub (Prevents Domain Hijacking)
1. On GitHub, click your **profile picture (top-right) → Settings → Pages** (under *Code, planning, and automation*).
2. Click **Add a domain** → enter `mohamed-elmejrab.com`.
3. GitHub shows a `TXT` record (e.g., `_github-pages-challenge-m-elmejrab` and a code).
4. Add that `TXT` record in Cloudflare **DNS → Records**, wait ~2 minutes, and click **Verify** on GitHub.

### 3. Enable Email Forwarding to `mohamed.elmejrab@gmail.com` ($0/yr)
1. In Cloudflare, go to **Email → Email Routing → Get started**.
2. Add your destination address: `mohamed.elmejrab@gmail.com` and click the verification link Cloudflare sends to your Gmail.
3. Create your custom alias (for example, `contact@mohamed-elmejrab.com` or `hello@mohamed-elmejrab.com`) → Action: **Send to an email** → `mohamed.elmejrab@gmail.com`.
4. Click **Add records and enable** so Cloudflare automatically sets the `MX` records.

### 4. Harden Anti-Spoofing & DNS Security
1. **DNSSEC:** In Cloudflare **DNS → Settings**, click **Enable DNSSEC**.
2. **DMARC (`TXT` record):** In **DNS → Records**, add:
   - **Type:** `TXT`
   - **Name:** `_dmarc`
   - **Content:** `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s;`
   *(This stops spammers from pretending to send emails from `@mohamed-elmejrab.com`.)*
3. **SPF Check:** In **DNS → Records**, check if Cloudflare created a `TXT` record on `@` starting with `v=spf1`. If none exists and you are **only** receiving/forwarding mail (not sending from the custom domain), add:
   - **Type:** `TXT`, **Name:** `@`, **Content:** `v=spf1 -all`

---

## Part 5: Publish the New Astro Site & Connect `mohamed-elmejrab.com`

Only do this **after** you are happy with your local testing in Part 1!

### 1. Add the `CNAME` File
In PowerShell inside `D:\Personal\Portfolio\25-07 Github Based Portfolio\mohamed-elmejrab`:
```powershell
git checkout feat/astro-portfolio
Set-Content -Path "public\CNAME" -Value "mohamed-elmejrab.com" -NoNewline
git add public\CNAME
git commit -m "Add custom domain CNAME for GitHub Pages"
git push origin feat/astro-portfolio
```

### 2. Merge `feat/astro-portfolio` into `main`
```powershell
git checkout main
git merge feat/astro-portfolio
git push origin main
```

### 3. Switch GitHub Pages to Deploy Astro via GitHub Actions
1. Go to `https://github.com/m-elmejrab/mohamed-elmejrab/settings/pages`.
2. Under **Build and deployment → Source**, change **Deploy from a branch** to **GitHub Actions**.
3. Go to the **Actions** tab in your repository and wait ~1–2 minutes for `Deploy Astro Portfolio to GitHub Pages` to show a green checkmark.

### 4. Attach Custom Domain & Enforce HTTPS in Repo Settings
1. Go back to **Settings → Pages** in your repo.
2. Under **Custom domain**, enter `mohamed-elmejrab.com` and click **Save**.
3. Wait 5–30 minutes (occasionally up to 24h) for the DNS check and Let's Encrypt SSL certificate to finish.
4. Once selectable, check **Enforce HTTPS**.

### 5. Final Live Checks
1. Visit `https://mohamed-elmejrab.com` (and verify `http://mohamed-elmejrab.com`, `https://www.mohamed-elmejrab.com`, and `https://m-elmejrab.github.io/mohamed-elmejrab/` all redirect to `https://mohamed-elmejrab.com/`).
2. Send a test email from a second email account to `contact@mohamed-elmejrab.com` and confirm it arrives in `mohamed.elmejrab@gmail.com`.
3. Test how your link looks when shared on LinkedIn using **[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)**.
4. *(Optional)* In Cloudflare **Analytics → Web Analytics**, add `mohamed-elmejrab.com` for free, cookieless visitor stats.

---

## Emergency Rollback: How to Restore Your Original Site in 30 Seconds

If anything ever goes wrong and you want your old `index.html` site back immediately:
1. Go to `https://github.com/m-elmejrab/mohamed-elmejrab/settings/pages`.
2. Change **Source** from **GitHub Actions** back to **Deploy from a branch**.
3. Select branch **`backup/legacy-html`** and folder **`/ (root)`**, then click **Save**.
Within ~60 seconds, your original site is live again!

---

## How to Edit Your Portfolio Later

- **Edit project text or add a new project:** Add or edit `.md` files inside `src/content/projects/`.
- **Update About or PhD Research text:** Edit `src/components/AboutSection.astro` or `src/components/ResearchSection.astro`.
- **Preview & deploy:** Run `npm.cmd run dev` to check locally, then `git add .`, `git commit -m "Update content"`, and `git push origin main` — GitHub Actions automatically rebuilds and publishes in ~1 minute.
