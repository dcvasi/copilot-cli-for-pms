# 🚀 Deployment Guide

This website is production-ready and can be deployed to multiple platforms. Choose the one that fits your needs.

## Option 1: GitHub Pages (Recommended - FREE)

The easiest and fastest way to deploy.

### Steps:

1. **Create a GitHub Repository**
   - Go to github.com and create a new public repository
   - Name it: `copilot-pm-website` (or any name you prefer)
   - Don't initialize with README (we have one)

2. **Push Your Code**
   ```bash
   cd /path/to/copilot-pm-website
   git init
   git add .
   git commit -m "Initial commit: PM Copilot CLI Mastery website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/copilot-pm-website.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click Settings → Pages
   - Select "Deploy from a branch"
   - Choose "main" branch and "/(root)" folder
   - Click Save
   - Wait 1-2 minutes

4. **Your site is live!**
   - Access it at: `https://YOUR_USERNAME.github.io/copilot-pm-website/`
   - Or if you set a custom domain: `https://your-custom-domain.com`

### Custom Domain (Optional)

1. Update your domain's DNS settings to point to GitHub's servers
2. In GitHub Settings → Pages → Custom domain: enter your domain
3. Enable HTTPS (automatic)

---

## Option 2: Netlify (FREE with extras)

Great for continuous deployment and easy updates.

### Steps:

1. **Push to GitHub** (if not already done - see Option 1)

2. **Connect to Netlify**
   - Go to netlify.com
   - Click "New site from Git"
   - Select GitHub and authorize
   - Choose your repository
   - Build settings (leave blank - this is a static site)
   - Deploy!

3. **Your site is live!**
   - Get automatic HTTPS
   - Auto-deploy on GitHub push
   - Custom domain support

---

## Option 3: Vercel (FREE)

Modern deployment platform, extremely fast.

### Steps:

1. **Push to GitHub** (if not already done)

2. **Deploy with Vercel**
   - Go to vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - No build configuration needed
   - Deploy!

---

## Option 4: Self-Hosted (Advanced)

Host on your own server.

### Basic Server Setup:

```bash
# Copy files to your server
scp -r copilot-pm-website/* user@your-server:/var/www/copilot-pm/

# Setup nginx
# Create /etc/nginx/sites-available/copilot-pm
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/copilot-pm;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Enable HTTPS with Let's Encrypt
    # (use certbot for automatic setup)
}
```

---

## Post-Deployment Checklist

After deploying, verify everything works:

- [ ] Homepage loads without errors
- [ ] All navigation links work
- [ ] Scenarios page displays all 12 scenarios
- [ ] Search functionality works on scenarios page
- [ ] Code blocks show copy buttons
- [ ] Learning path toggles expand/collapse
- [ ] Command tables are readable
- [ ] Footer links work
- [ ] Mobile view is responsive
- [ ] External links (GitHub, docs) open correctly

---

## Updating Your Site

### After Deployment:

**GitHub Pages / Netlify / Vercel:**
```bash
# Make changes
nano scenarios.html    # or edit in your editor

# Commit and push
git add .
git commit -m "Update scenario descriptions"
git push origin main

# Changes deploy automatically!
```

**Manual Changes to js/scenarios-data.js:**
```bash
# Edit the scenarios data
nano js/scenarios-data.js

# Add your new scenario to the array
git add js/scenarios-data.js
git commit -m "Add new scenario: X"
git push origin main
```

---

## Performance Tips

Your site is already optimized, but here are additional tips:

1. **Enable Gzip Compression** (GitHub Pages does this automatically)
2. **Leverage Browser Caching** (set far-future headers on your server)
3. **Monitor Performance** using:
   - Google PageSpeed Insights
   - WebPageTest.org
   - Lighthouse (built into Chrome DevTools)

### Check Performance:
```bash
# Using curl to check headers
curl -I https://your-site.com

# Should see gzip and caching headers
```

---

## Troubleshooting

### Site not appearing on GitHub Pages?

- Ensure `.nojekyll` file exists in root
- Check GitHub Actions in Settings → Actions
- Try enabling/disabling Pages and re-enabling
- Clear browser cache

### CSS/JS not loading?

- Check browser console for 404 errors
- Verify file paths are correct (case-sensitive)
- Check `index.html` links reference files correctly:
  - `<link rel="stylesheet" href="css/style.css">`
  - `<script src="js/main.js"></script>`

### Search not working?

- Open browser DevTools (F12)
- Check Console for JavaScript errors
- Verify `js/scenarios-data.js` loads correctly

---

## Domain Setup (Optional)

### Register a Domain:
- GoDaddy, Namecheap, Google Domains, etc.
- Cost: ~$10/year

### Point to GitHub Pages:
1. Get GitHub Pages IP: `185.199.108.153`
2. Create DNS A record pointing to that IP
3. In GitHub Settings → Pages → Custom domain
4. Enter your domain (e.g., pm-copilot-mastery.com)
5. Enable HTTPS

---

## Monitoring & Analytics (Optional)

### Add Google Analytics:

1. Create Google Analytics account
2. Add this to `<head>` of each HTML file:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

Replace `GA_ID` with your Google Analytics ID.

---

## Need Help?

- Check GitHub Pages documentation: https://docs.github.com/pages
- Netlify docs: https://docs.netlify.com
- Vercel docs: https://vercel.com/docs
- Create an issue in your repository

---

**You're all set!** 🎉 Your PM Copilot CLI Mastery website is now published and ready for the world to see.
