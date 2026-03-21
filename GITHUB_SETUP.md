# 🚀 GitHub Setup Guide

Your local git repository is ready! Here's how to push it to GitHub.

## Step 1: Create a GitHub Repository

1. Go to **github.com**
2. Click **"+"** icon → **"New repository"**
1. Name it: `copilot-cli-for-pms`
2. Description: "Copilot CLI for PMs: 12 Real Scenarios from Apple, Google & Spotify - Save 85% on technical decisions"
5. Choose **Public** (so others can use it)
6. **Do NOT** initialize with README (we have one)
7. Click **Create repository**

## Step 2: Connect Local Repository to GitHub

Copy-paste these commands into your terminal:

```bash
cd /Users/kural/Downloads/copilot

# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/copilot-cli-for-pms.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/dcvasi/copilot-cli-for-pms.git
git branch -M main
git push -u origin main
```

## Step 3: Verify on GitHub

1. Go to your repository: `https://github.com/dcvasi/copilot-cli-for-pms`
2. You should see all your files there
3. Click the commit hash to see the detailed commit message

## Step 4: Enable GitHub Pages

1. Go to your repository
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Build and deployment":
   - **Source:** "Deploy from a branch"
   - **Branch:** "main"
   - **Folder:** "/(root)"
4. Click **Save**
5. Wait 1-2 minutes for deployment
6. Your site is live at: `https://dcvasi.github.io/copilot-cli-for-pms/`

## Step 5: Share Your Repository

**Share the repository:**
```
https://github.com/dcvasi/copilot-cli-for-pms
```

**Share the live website:**
```
https://dcvasi.github.io/copilot-cli-for-pms/
```

---

## Future Updates

After you make changes locally:

```bash
# Make changes to any files
nano index.html  # or edit in your editor

# Stage and commit
git add .
git commit -m "Describe your changes"

# Push to GitHub
git push origin main

# Changes appear on your site in ~1 minute!
```

---

## Troubleshooting

### "Permission denied (publickey)"
You need to set up SSH keys:
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Follow prompts, then add public key to GitHub
# GitHub Settings → SSH and GPG keys → New SSH key
```

Or use HTTPS with personal access token instead.

### "fatal: 'origin' does not appear to be a git repository"
Make sure you're in the right directory:
```bash
cd /Users/kural/Downloads/copilot-pm-website
```

### Site not deploying to GitHub Pages
- Check Settings → Pages
- Verify "Deploy from a branch" is selected
- Ensure main branch is selected
- Wait 2-3 minutes for first deployment

---

## Your Git Repository

**Local location:**
```
/Users/kural/Downloads/copilot-pm-website/
```

**Git status:**
- ✅ Initialized
- ✅ All files added
- ✅ Initial commit created
- ⏳ Ready to push to GitHub

**Current branch:** main  
**Commit count:** 1

---

## Tips

1. **Make it a template repository:**
   - Settings → Check "Template repository"
   - Others can create new repos from yours

2. **Add topics:**
   - About section → Add topics
   - Examples: `copilot`, `github`, `product-management`, `education`

3. **Add a description:**
   - Edit repository description to help people find it

4. **Enable discussions:**
   - Settings → Discussions
   - Let others discuss using Copilot CLI

---

## Next Steps

1. Create GitHub repository (Steps 1-3)
2. Enable GitHub Pages (Step 4)
3. Share your site with your team!

---

**Your website will be live for the world to access!** 🌍

Questions? See QUICK_START.md or DEPLOYMENT_GUIDE.md
