<div align="center">

# ⚡ Khushal Gorkharam Choudhary — Senior Portfolio

<p align="center">
  <strong>Full-Stack & Web3 Developer • AI & Systems Builder • GSSoC '26 Contributor</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<p align="center">
  <a href="https://github.com/Khushal-93">GitHub</a> •
  <a href="https://linkedin.com/in/khushal-choudhary">LinkedIn</a> •
  <a href="mailto:khushalkc28@gmail.com">Email</a> •
  <a href="https://sure-d.vercel.app/">SureDeposit Demo</a> •
  <a href="https://deepguard-psi.vercel.app/">DeepGuard Demo</a>
</p>

---

</div>

## 🌟 Overview

A modern, high-performance, cyber-minimalist personal portfolio engineered with a **pure obsidian dark (`#000000`) & electric neon lime (`#C3E41D`)** design aesthetic.

Featuring interactive **React Bits 3D components**, custom **GSAP cursor spotlight tracking**, kinetic typography, and a fully decoupled **JSON-driven architecture**.

---

## ✨ Key Features & Interactive Components

- ⚡ **Kinetic Display Hero**: Giant letter-by-letter blur-in typography (`Fira Code` & `Antic`) with a centered 3D Pixar avatar and responsive `18vw` display typography.
- 💡 **Interactive 3D Accordion Gallery (`<AccordionGallery />`)**: Powered by GSAP with 3D tilt, parallax drift, and desaturation transitions to showcase flagship projects.
- 🔦 **Dynamic Cursor Spotlight Grid (`<ChromaGrid />`)**: Real-time cursor tracking with radial mask illumination over 6 core technical modules.
- 🔄 **CSS-only Infinite Marquee**: Seamless right-to-left scrolling testimonials and endorsements with pause-on-hover functionality.
- 📂 **Single Source of Truth (`src/data/portfolio.json`)**: 100% decoupled data architecture with typed `usePortfolio()` React hook — zero hardcoded profile data in UI components.
- 📱 **Fully Responsive & Accessible**: Built mobile-first with smooth scroll anchor offsets, safe word wrapping, and reduced-motion fallbacks.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend Core** | React 19, TypeScript, Vite |
| **Styling & Theme** | Tailwind CSS v4, Custom CSS Variables (`#C3E41D` Cyber Lime) |
| **Animations & 3D** | GSAP (GreenSock), Framer Motion |
| **Icons & Typography** | Lucide React, Custom Brand SVGs, Fira Code, Kanit, Antic |
| **Data Layer** | Typed JSON schema (`portfolio.json`) with custom React hooks |

---

## 🚀 Featured Engineering Projects

### 1. [SureDeposit (SureD)](https://sure-d.vercel.app/)
> **Decentralized Rental Deposit Escrow on Stellar**
- Trustless escrow smart contracts written in **Rust (Soroban SDK)** on Stellar testnet.
- Automated multi-sig condition releases with zero platform custody of tenant funds.
- Native Freighter Wallet authentication & Web3 onboarding.

### 2. [Truth Seeker (DeepGuard)](https://deepguard-psi.vercel.app/)
> **AI-Powered Deepfake & Media Manipulation Detector**
- Multimodal deep learning pipeline leveraging **Vision Transformers (ViT)** & CNNs.
- Real-time sub-2s inference backend built with **Python & FastAPI**.
- Visual confidence breakdown and anomaly heatmaps for synthetic media detection.

### 3. [WALL-E Robot](https://github.com/Khushal-93/WALL-E)
> **Autonomous Obstacle-Avoiding Embedded Robot**
- Embedded C++ firmware running on **Arduino UNO**.
- HC-SR04 ultrasonic distance sensor with real-time servo sweep logic.
- Dual-channel L298N motor driver calibration for smooth obstacle navigation.

---

## 📁 Project Architecture

```plaintext
portfolio/
├── public/
│   ├── avatar.jpg            # 3D Pixar character portrait
│   └── favicon.svg           # Metallic chrome monogram favicon
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AccordionGallery.tsx   # React Bits 3D image accordion
│   │   │   ├── AccordionGallery.css   # Accordion perspective styling
│   │   │   ├── ChromaGrid.tsx         # React Bits GSAP spotlight grid
│   │   │   ├── ChromaGrid.css         # Spotlight mask & glow styles
│   │   │   └── portfolio-hero.tsx     # Kinetic landing hero & nav
│   │   ├── icons/
│   │   │   └── BrandIcons.tsx         # GitHub, LinkedIn, X, Instagram SVGs
│   │   ├── AboutSection.tsx           # Bio, pillars, snapshot & education
│   │   ├── SkillsSection.tsx          # Categorized arsenal with ChromaGrid
│   │   ├── ExperienceSection.tsx      # Freelance & open-source timeline
│   │   ├── ServicesSection.tsx        # 4 Core technical capabilities
│   │   ├── ProjectsSection.tsx        # Project showcase & 3D gallery
│   │   ├── ProjectCard.tsx            # Sticky dark card with demo links
│   │   ├── TestimonialsSection.tsx    # Infinite horizontal marquee
│   │   ├── Footer.tsx                 # Contact banner, copy email & navigation
│   │   └── SocialLinks.tsx            # Adaptive social icon pills
│   ├── data/
│   │   └── portfolio.json             # Decoupled profile dataset
│   ├── hooks/
│   │   └── usePortfolio.ts            # Typed custom React hook
│   ├── types/
│   │   └── portfolio.ts               # TypeScript interfaces & types
│   ├── App.tsx                        # Main portfolio container
│   ├── index.css                      # Cyber Lime theme tokens & utility classes
│   └── main.tsx                       # React application entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Khushal-93/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Create a production build**:
   ```bash
   npm run build
   ```

---

## 📬 Contact & Connect

- **Name**: Khushal Gorkharam Choudhary
- **Email**: [khushalkc28@gmail.com](mailto:khushalkc28@gmail.com)
- **GitHub**: [@Khushal-93](https://github.com/Khushal-93)
- **LinkedIn**: [Khushal Choudhary](https://linkedin.com/in/khushal-choudhary)
- **Location**: Pune, Maharashtra, India

---

<div align="center">
  <sub>Built with ❤️ using React 19, TypeScript, Vite & Tailwind CSS</sub>
</div>
