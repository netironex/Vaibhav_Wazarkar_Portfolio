# Vaibhav Wazarkar - Professional Portfolio Website

A modern, professional portfolio website built with React, Vite, and Tailwind CSS featuring a terminal-themed operator console aesthetic.

## 🚀 Features

- **Terminal-Themed Design**: Operator console aesthetic with status indicators and system commands
- **Responsive Layout**: Mobile-first design that works across all devices
- **Portfolio Grid**: Dynamic filtering system for Certifications, Infrastructure Projects, and DevSecOps initiatives
- **Interactive Resume**: Timeline view of professional experience and education
- **Skills Terminal**: Interactive terminal-style skills showcase
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Performance Optimized**: Built with Vite for fast development and production builds

## 📋 Quick Start

### Prerequisites
- Node.js 18+ and npm installed

### Installation

```bash
cd Portfolio
npm install
npm run dev
```

The site will open at `http://localhost:5173`

## 🛠️ Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Navigation + System Status Bar
│   ├── Hero.jsx             # Hero Section with CTA
│   ├── PortfolioGrid.jsx    # Portfolio Grid with Filtering
│   ├── Resume.jsx           # Experience Timeline
│   ├── Skills.jsx           # Terminal Skills Section
│   ├── Footer.jsx           # Footer with Contact Info
│   └── Common.jsx           # Reusable Components (Button, Card, Badge)
├── utils/
│   ├── constants.js         # Resume Data & Content
│   ├── motion.js            # Framer Motion Variants
│   └── cn.js                # Utility Functions
├── App.jsx                  # Main Application Component
├── main.jsx                 # React Entry Point
└── index.css                # Global Styles
```

## 🎨 Customization

### Update Resume Data
Edit `/src/utils/constants.js` to update:
- Professional experience
- Education
- Certifications
- Projects
- Skills

### Color Scheme
Modify colors in `tailwind.config.cjs`:
- Primary: `#050816`
- Accent Green: `#00ff88`
- Accent Blue: `#00bfff`
- Accent Pink: `#ff006e`

### Navigation
Update `NAVIGATION` array in `constants.js` to modify navigation links.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📦 Dependencies

- **React 18.2**: UI Library
- **Vite 4.3**: Build tool
- **Tailwind CSS 3.3**: Utility-first CSS
- **Framer Motion 10.12**: Animation library
- **Lucide React 0.294**: Icon library

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Performance

- Lighthouse Score: 90+
- Fully responsive
- SEO optimized
- Fast page load times

## 📄 License

This project is personal and proprietary. All rights reserved to Vaibhav Wazarkar.

## 📧 Contact

- **Email**: vaibhav.wazarkar@example.com
- **GitHub**: [github.com/vaibhavwazarkar](https://github.com/vaibhavwazarkar)
- **LinkedIn**: [linkedin.com/in/vaibhavwazarkar](https://linkedin.com/in/vaibhavwazarkar)

---

**Built with ☁️ Cloud passion and ⚡ DevOps excellence**
