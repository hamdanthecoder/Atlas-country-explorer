# 🌍 Atlas — Country Explorer

A beautiful, modern country explorer built with **React + Vite + Tailwind CSS**.

## ✨ Features

- 🗺️ **193 countries** with flag, population, region, capital, languages, currency, borders
- 🔍 **Instant search** with debouncing and highlighted results
- 🌍 **Region filter** — Africa, Americas, Asia, Europe, Oceania, Antarctic
- 📊 **Sort** by name (A-Z / Z-A) or population (high/low)
- 🃏 **Grid & List view** toggle
- 🌙 **Dark / Light mode** with localStorage persistence
- ♥ **Favorites panel** — save & manage countries
- 🖱️ **3D tilt effect** on card hover
- 📱 **Fully responsive** — mobile, tablet, desktop
- ⚡ **No API dependency** — all 193 countries embedded locally

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Google Fonts | Syne + DM Sans typography |
| flagcdn.com | Flag images |

## 📁 Project Structure

```
atlas-app/
├── public/
├── src/
│   ├── App.jsx        # Main app + all components
│   ├── main.jsx       # React entry point
│   └── index.css      # Tailwind + global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design

- **Font**: Syne (headings) + DM Sans (body)
- **Dark theme**: Pure black `#0a0a0a` backgrounds
- **Light theme**: Clean white `#f5f5f5` backgrounds
- **Animations**: CSS keyframes + 3D perspective tilt on cards

---

Built with ♥
