# Aman Sharma — Portfolio Website

A modern, dark-themed developer portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm / yarn / pnpm

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Folder Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + SEO metadata
│   │   ├── page.tsx            # Main page assembling all sections
│   │   └── globals.css         # Global styles, fonts, utilities
│   ├── components/
│   │   └── sections/
│   │       ├── Navbar.tsx
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Skills.tsx
│   │       ├── Projects.tsx
│   │       ├── Experience.tsx
│   │       ├── Certifications.tsx
│   │       ├── Achievements.tsx
│   │       ├── Contact.tsx
│   │       └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts        # ← ALL your content lives here
│   └── lib/
│       └── utils.ts
├── public/
│   └── resume.pdf              # ← Drop your resume PDF here
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## ✏️ Customising Content

All personal data is in one file: **`src/data/portfolio.ts`**

Edit that file to update:
- Name, roles, tagline
- About text
- Skills list
- Projects (title, stack, features, links)
- Experience timeline
- Certifications
- Achievements
- Contact links (LinkedIn, GitHub, Twitter)

---

## 📄 Adding Your Resume

1. Export your resume as `resume.pdf`
2. Place it in the `/public/` folder
3. The "Resume ↓" button in the navbar will automatically link to it

---

## 📬 Setting Up the Contact Form

The contact form currently simulates a send. To make it real:

### Option A — Formspree (easiest, free)
1. Go to [formspree.io](https://formspree.io) and create a form
2. Get your form endpoint URL (e.g., `https://formspree.io/f/xyzabc`)
3. In `Contact.tsx`, replace the `handleSubmit` function:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  await fetch("https://formspree.io/f/YOUR_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  setLoading(false);
  setSent(true);
};
```

### Option B — EmailJS
Install: `npm install @emailjs/browser` and configure with your service ID.

---

## 🌐 Deploying to Vercel (Recommended)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"New Project"**
3. Import your portfolio repository
4. Vercel auto-detects Next.js — just click **"Deploy"**
5. Your site goes live at `https://your-project.vercel.app`

### Step 3 — Custom Domain (optional)
1. In your Vercel project → **Settings → Domains**
2. Add your domain (e.g., `amansharma.dev`)
3. Update DNS records at your registrar

---

## ⚡ Build for Production

```bash
npm run build
```
Outputs to `/out/` folder (static export).

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 14 | Framework + Static Export |
| TypeScript | Type Safety |
| Tailwind CSS | Utility-first Styling |
| Framer Motion | Animations & Transitions |
| Lucide React | Icons |

---

## 📝 License

MIT — free to use, modify, and deploy.
