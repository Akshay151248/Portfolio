# Akshay Boya — Portfolio

A clean, minimal developer portfolio built with **React + Vite + Tailwind CSS**, inspired by the [Cleanfolio](https://github.com/rjshkhr/cleanfolio) design.

---

## 🚀 Tech Stack

- **React 18** — UI components
- **Vite 5** — blazing-fast dev server & build tool
- **Tailwind CSS 3** — utility-first styling
- **JetBrains Mono** + **DM Sans** — typography

---

## 📁 Folder Structure

```
akshay-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky nav with active-section highlight
│   │   ├── Hero.jsx          # Typewriter hero with stats & CTAs
│   │   ├── About.jsx         # Summary, education, achievements
│   │   ├── Skills.jsx        # Grouped skill cards
│   │   ├── Projects.jsx      # Filterable project cards
│   │   ├── Experience.jsx    # Tab-based work timeline
│   │   ├── Contact.jsx       # Email CTA + social links
│   │   └── Footer.jsx        # Minimal footer
│   ├── data/
│   │   └── portfolio.js      # ← All content lives here
│   ├── hooks/
│   │   └── useScrollAnimation.js  # IntersectionObserver fade-up hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🖥️ Run Locally

### Prerequisites
- Node.js **v18+**
- npm or yarn

### Steps

```bash
# 1. Clone or unzip the project
cd akshay-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
# Output will be in the /dist folder

# Preview the production build locally
npm run preview
```

---

## ☁️ Deploy

### Option A — Vercel (recommended)

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Your site is live at `your-project.vercel.app`

**Or use the Vercel CLI:**

```bash
npm install -g vercel
vercel
# Follow the prompts — framework will be auto-detected as Vite
```

---

### Option B — Netlify

1. Push to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**

**Or drag & drop:**

```bash
npm run build
# Drag the /dist folder to netlify.com/drop
```

---

## ✏️ Customisation

All personal content is in one file: **`src/data/portfolio.js`**

| Export | What it controls |
|--------|-----------------|
| `personal` | Name, role, email, tagline, LinkedIn |
| `skillGroups` | Skills grouped by category |
| `experiences` | Work history with bullet points |
| `projects` | Project cards with tech + highlights |
| `education` | Degree, institution |
| `achievements` | Certs & awards |
| `navLinks` | Navbar links |

Colors and typography are in `tailwind.config.js`.

---

## ✅ Features

- [x] Sticky navbar with active-section highlight
- [x] Typewriter hero with animated role cycling
- [x] Scroll-triggered fade-up animations (IntersectionObserver)
- [x] Filterable projects grid (by category)
- [x] Tab-based experience timeline
- [x] Responsive — mobile, tablet, desktop
- [x] Subtle noise texture + dot grid background
- [x] Smooth scrolling
- [x] Dark theme (default)

---

## 📄 License

MIT — free to use and customise.
