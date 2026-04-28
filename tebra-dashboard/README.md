# Tebra TAM Dashboard

Internal dashboard mapping Tebra's addressable market by specialty and size against current win/loss performance. Built for PLG strategy planning.

---

## Setting Your Password (DO THIS FIRST)

The dashboard is gated by password. The password is stored as a SHA-256 hash so it isn't visible in the code.

### Step 1: Generate your password hash

Open your browser, go to **any website** (literally any page like google.com), and press **F12** (or right-click → Inspect). A panel will open. Click the **Console** tab.

Paste this into the console, **replacing `YOUR-PASSWORD-HERE` with your actual password**, and press Enter:

```javascript
async function hash(pw) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
hash('YOUR-PASSWORD-HERE').then(h => console.log(h));
```

A long string of letters/numbers will appear (64 characters). **Copy it.**

### Step 2: Paste your hash into the code

Open `src/App.jsx`. Find this line near the top:

```javascript
const PASSWORD_HASH = 'REPLACE_WITH_YOUR_HASH'
```

Replace `REPLACE_WITH_YOUR_HASH` with the hash you just copied. Save the file.

That's it. The plain-text password is never stored in the code.

---

## Local Testing (Optional)

If you want to test the dashboard on your laptop before deploying:

```bash
npm install
npm run dev
```

Then visit `http://localhost:5173` in your browser.

---

## Deploying to Vercel

1. Push this folder to a new GitHub repository
2. Go to [vercel.com](https://vercel.com) and click "Add New → Project"
3. Import your GitHub repository
4. Click "Deploy" (use defaults — Vercel auto-detects Vite)
5. Your dashboard will be live at `https://YOUR-PROJECT-NAME.vercel.app`

---

## Updating the Dashboard

Replace `src/TAMDashboard.jsx` with the new version, commit to GitHub, and Vercel will auto-deploy in ~30 seconds.

---

## Data Sources

- **TAM data:** US Bureau of Labor Statistics QCEW, Sector 621, Q1 2021
- **Win/loss data:** Tebra Specialty Win/Loss Analysis, FY25–Mar 2026

See the in-dashboard methodology section for full caveats.
