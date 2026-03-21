# Quick Start - 5 Minutes to Live

Get your "Copilot CLI for PMs" website live in 5 minutes using GitHub Pages.

## Step 1: Create GitHub Account (if needed)
- Go to github.com
- Sign up for free
- Verify your email

## Step 2: Clone This Repository
```bash
# Option A: Using Git (if you have Git installed)
git clone https://github.com/dcvasi/copilot-cli-for-pms.git
cd copilot-cli-for-pms

# Option B: Download as ZIP
# Go to github.com/dcvasi/copilot-cli-for-pms
# Click "Code" → "Download ZIP"
# Extract the ZIP file
```

## Step 3: Publish to GitHub Pages
```bash
# Initialize git if you haven't already
git init
git add .
git commit -m "Initial commit"
git branch -M main

# Add your GitHub repository
git remote add origin https://github.com/dcvasi/copilot-cli-for-pms.git
git push -u origin main
```

## Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings**
3. Click **Pages** (left sidebar)
4. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
5. Click **Save**
6. Wait 1-2 minutes

## Step 5: Visit Your Website! 🎉
- Your site is live at: `https://dcvasi.github.io/copilot-cli-for-pms/`
- Share the link with your team!

---

## That's It!

You now have a live, professional PM Copilot CLI guide deployed.

### Next Steps:
- Customize the content (edit HTML files)
- Add your own scenarios (edit `js/scenarios-data.js`)
- Share with your team
- Watch it spread through your organization!

### Want to Update Later?
```bash
# Make changes to any HTML file
# Then:
git add .
git commit -m "Update content"
git push origin main

# Changes appear on your site in ~1 minute!
```

---

## Troubleshooting

**Site not showing up?**
- Check GitHub Settings → Pages again
- Wait 2-3 minutes (first deploy takes longer)
- Clear your browser cache

**CSS/styling looks broken?**
- Check that `.nojekyll` file exists
- Make sure file paths are correct
- Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)

**Need more help?**
- See DEPLOYMENT_GUIDE.md for detailed instructions
- Check GitHub Pages docs: https://docs.github.com/pages

---

**Enjoy your new Copilot CLI for PMs website!** 🚀
