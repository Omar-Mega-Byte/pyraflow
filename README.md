# 🔺 PyraFlow – Software House Website

> **PyraFlow** is a next-generation software house delivering cutting-edge web, mobile, and AI solutions. This is the official frontend for the PyraFlow website — a production-ready, fully interactive, bilingual (English/Arabic) single-page application.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)

---

## ✨ Features

- **🎨 Neon Yellow Theme** – Vibrant brand identity with neon glow effects, glossy buttons, and gradient accents
- **🌗 Dark / Light Mode** – Toggle between themes with smooth transitions (persisted in localStorage)
- **🌐 Bilingual (EN / AR)** – Full English and Arabic support with automatic RTL/LTR layout switching
- **🎮 3D Interactive Elements** – Tiltable cards (vanilla-tilt.js), floating 3D shapes (Three.js / React Three Fiber)
- **✨ Smooth Animations** – Entrance animations, hover effects, glossy reflections, neon glow pulses
- **📱 Fully Responsive** – Optimized for desktop, tablet, and mobile screens
- **📊 Dashboard Demo** – Analytics preview section with interactive bar charts and stat cards
- **📦 Mock Data Driven** – All content loaded from bilingual JSON data files

---

## 🏗️ Project Structure

```
pyraflow-website/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles, Tailwind layers, custom utilities
│   │   ├── layout.tsx           # Root layout with fonts and metadata
│   │   └── page.tsx             # Main SPA page composing all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Fixed glassmorphism navbar with toggles
│   │   │   └── Footer.tsx       # Full-width footer with social links
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx      # Landing hero with 3D background
│   │   │   ├── ServicesSection.tsx   # Tiltable service cards
│   │   │   ├── PortfolioSection.tsx  # Project showcase with modal
│   │   │   ├── DashboardSection.tsx  # Analytics dashboard preview
│   │   │   ├── AboutSection.tsx      # Company story, values, team
│   │   │   └── ContactSection.tsx    # Contact form with info cards
│   │   ├── three/
│   │   │   └── FloatingShapes.tsx    # Three.js floating 3D shapes
│   │   └── ui/
│   │       ├── GlossyButton.tsx     # Glossy neon-accented buttons
│   │       ├── SectionTitle.tsx     # Consistent section headings
│   │       ├── SectionWrapper.tsx   # Reusable section container
│   │       └── TiltCard.tsx         # 3D tiltable card (vanilla-tilt)
│   ├── context/
│   │   ├── ThemeContext.tsx      # Dark/Light mode state management
│   │   └── LanguageContext.tsx   # EN/AR language + RTL state management
│   ├── data/
│   │   └── content.json         # Bilingual mock data for all sections
│   └── types/
│       └── vanilla-tilt.d.ts    # TypeScript declarations for vanilla-tilt
├── tailwind.config.ts           # Extended Tailwind config with custom theme
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/pyraflow-website.git
cd pyraflow-website

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start the production server
npm start
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push the code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Next.js — click **Deploy**
4. Done! Your site is live.

### Netlify

1. Push the code to a GitHub repository
2. Go to [netlify.com](https://netlify.com) and import the repository
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Deploy

---

## 🎨 Theme Customization

The Neon Yellow color palette is defined in `tailwind.config.ts`:

```ts
neon: {
  50:  "#FEFCE8",
  100: "#FEF9C3",
  200: "#FEF08A",
  300: "#FDE047",
  400: "#FACC15",  // Primary brand color
  500: "#EAB308",
  600: "#D4A017",
}
```

---

## 📝 Adding Content

All website text is in `src/data/content.json` with bilingual support:

```json
{
  "title": {
    "en": "English text",
    "ar": "النص العربي"
  }
}
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Three.js / R3F** | 3D floating shapes |
| **vanilla-tilt.js** | 3D tiltable card effects |
| **Framer Motion** | Smooth animations |
| **Lucide React** | Icon library |

---

## 📄 License

MIT © PyraFlow 2026
