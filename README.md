# Koppula Lakshmi Sowjanya — Personal Portfolio Website

A responsive, recruiter-ready static personal portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5**, **Font Awesome 6**, and **Google Fonts** using a cohesive **Light Green + Baby Pink** design system (with Light/Dark mode toggle).

No React, Node.js, PHP, database, or paid dependencies are required.

## Folder Structure

```text
sowjanya-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── script.js
│   ├── projects.js
│   └── certificates.js
├── assets/
│   ├── images/
│   │   └── favicon.svg
│   ├── profile/
│   ├── internships/
│   ├── projects/
│   │   ├── bugpilot-ai.svg
│   │   ├── queueless.svg
│   │   ├── medicheck-india.svg
│   │   ├── rising-waters.svg
│   │   ├── campus-bot.svg
│   │   └── vehicle-theft-iot.svg
│   ├── achievements/
│   ├── certificates/
│   └── resume/
└── README.md
```

## Run Locally

Because the site checks for optional local PDF/image assets via `fetch(..., { method: "HEAD" })`, serve it over HTTP rather than opening `index.html` directly via `file://`:

### Option 1: Python
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000`.

### Option 2: VS Code Live Server
Open the folder in VS Code and click **Go Live** on `index.html`.

## Included Resume & Verified Certificates

Verified assets synced from the latest resume and Google Drive folders (`Certificates`, `NPTEL`, `Cohorts`):

- **Resume:** `assets/resume/KOPPULA_LAKSHMI_SOWJANYA_ATS_RESUME.pdf`
- **Internships:** `assets/internships/` (AICTE–EduSkills, SmartBridge/SmartInternz, APSCHE CSC India, Anurag IT Solutions)
- **Achievements:** `assets/achievements/` (Innovexa-2K26, Published Book, MAT Journals Paper, Tech Slides 2025, Rotaract Educational Hunt, AIgnite, Flipkart Runway)
- **Certifications:** `assets/certificates/` (AWS SAA/DVA/AI/Cloud Practitioner, Microsoft Fabric Data Engineer, ServiceNow CSA/CAD, Salesforce Agentforce, Alibaba Cloud, NPTEL, Infosys Springboard, NASSCOM, IBM, EY & Microsoft, HackerRank, StanfordOnline/edX, Cisco)

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (e.g., `23A31A0514.github.io` or `portfolio`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`.
4. Click **Save**. Your site will be live at `https://23A31A0514.github.io/<repo-name>/`.

## Deploy to Netlify

1. Log in to [Netlify](https://www.netlify.com/) and click **Add new site → Import an existing project** (or drag-and-drop this folder in **Sites**).
2. Leave **Build command** empty and set **Publish directory** to `.`.
3. Click **Deploy site**.

## Deploy to Vercel

1. Log in to [Vercel](https://vercel.com/) and import the GitHub repository.
2. Select **Framework Preset: Other** and leave build/output settings blank.
3. Click **Deploy**.
