# Contributing to PM Copilot CLI Mastery

Thank you for your interest in contributing! This guide will help you get started.

## Ways to Contribute

### 1. Add New Scenarios
Do you have a real-world PM scenario using Copilot CLI? Add it!

- Edit `js/scenarios-data.js`
- Follow the existing scenario format
- Include: title, category, company, challenge, solution, commands, follow-ups, expected output, time savings
- Submit a pull request

### 2. Improve Documentation
- Fix typos and grammar
- Clarify instructions
- Add missing command examples
- Improve the learning path

### 3. Report Issues
Found a bug or broken link? Open an issue describing:
- What you found
- Where it is (page, section)
- Expected vs. actual behavior

### 4. Suggest Improvements
Have an idea for a new feature or improvement? Open an issue with:
- What you want to add
- Why it would be valuable
- How it fits with the guide's goals

## Development Setup

### Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/copilot-pm-website.git
cd copilot-pm-website

# Open in your browser
# Option 1: Use a local server (Python)
python3 -m http.server 8000
# Then visit: http://localhost:8000

# Option 2: Use Node.js
npx http-server

# Option 3: Just open index.html in your browser
# File → Open File → index.html
```

### File Structure

```
copilot-pm-website/
├── index.html                 # Home page
├── scenarios.html             # 12 scenarios
├── commands.html              # Command reference
├── templates.html             # Query templates
├── learning-path.html         # 4-week learning path
├── resources.html             # Benchmarks & quick start
├── about.html                 # About the guide
├── css/
│   └── style.css             # All styling
├── js/
│   ├── main.js               # Core functionality
│   └── scenarios-data.js      # Scenario data (editable)
├── README.md                  # Project documentation
└── CONTRIBUTING.md            # This file
```

## Adding a New Scenario

1. Open `js/scenarios-data.js`
2. Add to the `scenarios` array:

```javascript
{
    id: 13,
    title: "Your Scenario Title",
    category: "Learning & Understanding|Analysis & Assessment|Decision-Making|Communication",
    company: "Company Name",
    timeBefore: "8h",
    timeAfter: "1h",
    timeSaved: "87%",
    description: "One-line description of the scenario",
    challenge: "What's the PM challenge here?",
    solution: "How to use Copilot CLI to solve it",
    commands: [
        "command1",
        "command2"
    ],
    followUp: [
        "Question 1",
        "Question 2"
    ],
    expectedOutput: "What should the PM learn/understand/decide"
}
```

3. Test by opening the website and viewing the scenarios page
4. Submit a pull request

## Editing Content

### Update Commands
- Edit `commands.html`
- Add command cards, update descriptions
- Test all links work

### Update Templates
- Edit `templates.html`
- Add or refine copy-paste templates
- Keep examples realistic

### Update Learning Path
- Edit `learning-path.html`
- Adjust week structure or tasks
- Keep daily time commitment at 20-30 min

### Update Resources
- Edit `resources.html`
- Add new time benchmarks
- Update troubleshooting section

## Deployment

This site is ready to deploy to GitHub Pages:

```bash
# 1. Create a new repository on GitHub
# 2. Push your changes
git push origin main

# 3. In GitHub, go to Settings → Pages
# 4. Select "Deploy from a branch"
# 5. Select "main" branch
# 6. Select "/ (root)" folder
# 7. Click Save

# Your site will be live at: https://YOUR_USERNAME.github.io/copilot-pm-website/
```

## Code Style

- Use semantic HTML5
- Write clean, readable JavaScript (ES6+)
- Use CSS variables for theming
- Keep color palette consistent
- Maintain mobile-first responsive design

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test locally
5. Commit with clear messages: `git commit -m "Add X scenario"`
6. Push to your fork: `git push origin feature/your-feature`
7. Open a Pull Request describing your changes

## Questions?

Open an issue or start a discussion. We're happy to help!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make PM Copilot CLI Mastery better for everyone! 🚀
