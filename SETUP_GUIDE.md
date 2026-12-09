# 🚀 Portfolio Setup & Deployment Guide

## Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
cd d:\Vaibhav_Portfolio\Portfolio
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```
Production files will be in the `dist/` folder.

---

## 📋 Project Structure

```
Portfolio/
│
├── src/
│   ├── components/              # React Components
│   │   ├── Header.jsx           # Navigation + Status Bar
│   │   ├── Hero.jsx             # Hero Section
│   │   ├── PortfolioGrid.jsx    # Portfolio with Filters
│   │   ├── Resume.jsx           # Timeline
│   │   ├── Skills.jsx           # Skills Section
│   │   ├── Footer.jsx           # Footer
│   │   ├── Common.jsx           # Reusable Components
│   │   └── index.js             # Component Exports
│   │
│   ├── utils/                   # Utility Functions
│   │   ├── constants.js         # ⭐ ALL DATA HERE (Resume, Skills, Projects)
│   │   ├── motion.js            # Framer Motion Animations
│   │   └── cn.js                # Utility Functions
│   │
│   ├── App.jsx                  # Main App Component
│   ├── main.jsx                 # React Entry Point
│   └── index.css                # Global Styles
│
├── public/                      # Static Assets (favicon, etc.)
├── index.html                   # HTML Template
├── package.json                 # Dependencies
├── vite.config.js               # Vite Configuration
├── tailwind.config.cjs          # Tailwind Configuration
├── postcss.config.js            # PostCSS Configuration
├── tsconfig.json                # TypeScript Config
├── .eslintrc.cjs                # ESLint Config
├── .gitignore                   # Git Ignore
├── README.md                    # Quick Start Guide
├── ARCHITECTURE.md              # Technical Documentation
└── SETUP_GUIDE.md              # This File
```

---

## 🎨 Customization Guide

### Update Your Content

**1. Edit Resume Data** (`src/utils/constants.js`)
```javascript
export const RESUME_DATA = {
  name: 'Vaibhav Wazarkar',
  title: 'Cloud & DevSecOps Engineer',
  email: 'your-email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  // ... Update all sections
};
```

**2. Add/Edit Projects**
- Infrastructure projects: `infrastructure_projects` array
- DevSecOps projects: `devsecops_projects` array
- Certifications: `certifications` array

**3. Update Skills**
Each skill category in `skills` object:
```javascript
'Cloud Platforms': {
  items: ['Azure (Expert)', 'AWS (Intermediate)'],
  level: 'Expert',
  icon: 'Cloud',
}
```

### Customize Colors

Edit `tailwind.config.cjs`:
```javascript
theme: {
  extend: {
    colors: {
      'accent-green': '#00ff88',    // Change this
      'accent-blue': '#00bfff',     // Change this
      'accent-pink': '#ff006e',     // Change this
      // ... more colors
    },
  },
}
```

### Modify Animations

Edit `src/utils/motion.js` to adjust:
- Fade speeds
- Slide distances
- Stagger delays
- Hover effects

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended ⭐)

**Easiest for React + Vite projects**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site will be live in 2 minutes!

**Custom Domain:**
1. Go to Vercel Dashboard
2. Project Settings → Domains
3. Add your custom domain

### Option 2: Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. Push code to GitHub
2. Go to repository Settings → Pages
3. Set source to `main` branch, `/docs` folder
4. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   });
   ```

### Option 4: Self-Hosted (Docker)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 📊 SEO & Meta Tags

Update `index.html`:
```html
<meta name="description" content="Your professional description" />
<meta name="keywords" content="cloud, devops, azure, kubernetes" />
<meta property="og:title" content="Your Name - Your Title" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="https://yoursite.com/og-image.png" />
```

---

## 🔍 Performance Tips

### 1. Optimize Images
```bash
npm install --save-dev imagemin
```

### 2. Add Compression
Already included via Vite build optimization.

### 3. Monitor with Lighthouse
```bash
npm install -g lighthouse
lighthouse https://yoursite.com
```

### 4. Use CDN
- Deploy to Vercel/Netlify for automatic CDN
- Or use Cloudflare for DNS + caching

---

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Styles not loading
```bash
# Rebuild Tailwind cache
rm -rf node_modules/.vite
npm run dev
```

### Build fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📈 Analytics Setup

### Google Analytics
Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔒 Security

- ✅ No sensitive data in repo
- ✅ Environment variables for API keys (if needed)
- ✅ HTTPS enabled on all deployments
- ✅ CSP headers configured (Vercel/Netlify default)

---

## 📱 Mobile Testing

Test on actual devices:
```bash
npm run dev -- --host
```

Access from mobile: `http://your-ip-address:5173`

---

## 🎯 Next Steps

1. **Update Content** → Edit `src/utils/constants.js`
2. **Test Locally** → Run `npm run dev`
3. **Build** → Run `npm run build`
4. **Deploy** → Choose deployment platform
5. **Configure Domain** → Add custom domain
6. **Setup Analytics** → Google Analytics / Vercel Analytics

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Vite Docs**: https://vitejs.dev
- **Vercel Docs**: https://vercel.com/docs

---

## 💡 Pro Tips

1. **Keep data organized**: All content in `constants.js`
2. **Test before deploy**: `npm run preview`
3. **Use Git**: Track all changes
4. **Update regularly**: Keep projects & skills current
5. **Monitor metrics**: Use Vercel Analytics

---

## ✅ Pre-Launch Checklist

- [ ] All content updated in `constants.js`
- [ ] Social links working (GitHub, LinkedIn)
- [ ] Email link correct
- [ ] Portfolio projects have accurate descriptions
- [ ] All certifications with proper dates
- [ ] Skills section complete
- [ ] Mobile responsive testing done
- [ ] Performance checked (Lighthouse 90+)
- [ ] All links tested
- [ ] Meta tags updated
- [ ] Analytics configured
- [ ] Custom domain added
- [ ] 404 page configured (Vercel auto-handles)

---

## 🎉 Launch!

Your portfolio is now ready to showcase your cloud & DevOps expertise to the world!

**Questions?** Check ARCHITECTURE.md for technical details.
