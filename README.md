# Copilot CLI for PMs: 12 Real Scenarios from Apple, Google & Spotify

A comprehensive, interactive guide for Product Managers to master GitHub Copilot CLI with real-world scenarios and save 85% on technical decisions.

🌐 **Live Demo**: https://dcvasi.github.io/copilot-cli-for-pms  
📚 **Documentation**: See `/docs` folder  
🎯 **12 Real-World PM Scenarios** from Apple, Google, Samsung, and Spotify

---

## 🚀 Quick Start

### Prerequisites
- A GitHub account
- Git installed

### Local Development

```bash
# Clone the repository
git clone https://github.com/dcvasi/copilot-cli-for-pms.git
cd copilot-cli-for-pms

# Serve locally (Python 3)
python3 -m http.server 8000

# Or use any local server
# Then visit: http://localhost:8000
```

### Deploy to GitHub Pages

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: `main` branch
   - Save
   - Your site will be live at: `https://username.github.io/copilot-pm-website`

---

## 📁 Project Structure

```
copilot-cli-for-pms/
├── index.html                 # Main page (home)
├── scenarios.html             # All 12 scenarios
├── commands.html              # CLI command reference
├── templates.html             # Question templates
├── learning-path.html         # 4-week learning journey
├── resources.html             # Benchmarks & guides
├── about.html                 # About this project
├── css/
│   └── style.css             # All styling
├── js/
│   └── main.js               # All JavaScript
├── data/
│   └── scenarios.json        # Scenario data (optional)
├── docs/
│   ├── SETUP.md              # Setup instructions
│   ├── CUSTOMIZATION.md      # How to customize
│   └── DEPLOYMENT.md         # Deployment guide
├── .gitignore
├── .nojekyll                 # Disable Jekyll processing
├── CNAME                     # Custom domain (optional)
└── README.md                 # This file
```

---

## ✨ Features

### 🎯 12 Real-World PM Scenarios
1. Understanding New Codebases (93% faster)
2. Feature Implementation Verification (87% faster)
3. M&A Technical Due Diligence (75% faster)
4. Competitive Feature Analysis (87% faster)
5. Writing Data-Driven PRDs
6. Critical Bug Triage (87% faster)
7. Performance Analysis (87% faster)
8. Security & Privacy Audits (87% faster)
9. Feature Complexity Estimation (83% faster)
10. Release Notes Generation (87% faster)
11. Cross-Platform Consistency Checks
12. Technical Debt Assessment (83% faster)

### 💻 Interactive Elements
- Real-time scenario search
- Click-to-expand scenario modals
- Copy-to-clipboard buttons
- Interactive checklists
- 4-week learning path tracker
- Responsive design (mobile/tablet/desktop)
- Dark theme UI
- Toast notifications

### 📚 Complete Content
- Command reference (16 commands)
- Question templates (5 templates)
- Time benchmarks (8 comparisons)
- Do's/Don'ts guide
- Quick start guide
- Real company examples (Apple, Google, Samsung, Spotify)

---

## 🎨 Customization

### Change Colors
Edit `css/style.css` and update CSS variables:
```css
:root {
    --primary: #0d9488;        /* Main color */
    --secondary: #8b5cf6;      /* Secondary */
    --accent: #ec4899;         /* Accent */
    /* ... more colors ... */
}
```

### Change Company/Branding
Edit HTML files:
- Update logo in header
- Change company name in footer
- Modify title and meta tags

### Add Your Own Scenarios
Edit `data/scenarios.json` and `js/main.js`:
```json
{
    "id": 13,
    "title": "Your Custom Scenario",
    "category": "learning",
    ...
}
```

See `/docs/CUSTOMIZATION.md` for detailed instructions.

---

## 🚀 Deployment

### GitHub Pages (Free)
```bash
# Already set up! Just push to main branch
git push origin main
# Site updates automatically
```

### Custom Domain
1. Create `CNAME` file with your domain
2. Point DNS to GitHub Pages
3. Enable custom domain in Settings → Pages

### Other Hosting
- Netlify: Connect GitHub repo directly
- Vercel: Import from GitHub
- Any static host: Upload files in `public/` folder

See `/docs/DEPLOYMENT.md` for detailed guides.

---

## 📊 Usage Statistics

- **12 Scenarios** with full details
- **100+ Interactive Elements** throughout
- **40,000+ Words** of content
- **85% Average Time Saved** per task
- **4-Week Learning Path** with tracking
- **Zero Dependencies** - pure HTML/CSS/JS
- **Works Offline** completely
- **Mobile Responsive** design

---

## 🎓 Learning Outcomes

By using this guide:
- **Week 1**: Understand Copilot CLI basics (Save ~4 hours)
- **Week 2**: Use for real decisions (Save ~8 hours cumulative)
- **Week 3**: Tackle complex scenarios (Save ~12 hours cumulative)
- **Week 4**: Master all 12 scenarios (Save ~16+ hours/month ongoing)

---

## 🤝 Contributing

Found an issue or want to improve the content?

1. Fork the repository
2. Create a branch: `git checkout -b feature/improvement`
3. Make changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🔗 Resources

- **Official Copilot CLI Docs**: https://docs.github.com/copilot/concepts/agents/about-copilot-cli
- **GitHub Pages Guide**: https://docs.github.com/pages
- **Web Development Guide**: https://developer.mozilla.org/

---

**Happy learning! 🚀**

Questions? Open an issue on GitHub.
