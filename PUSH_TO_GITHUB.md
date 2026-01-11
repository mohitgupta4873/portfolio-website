# Push to GitHub - Instructions

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio-website` (or any name you prefer)
3. Description: "My personal portfolio website built with React"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Push to GitHub

After creating the repository, GitHub will show you commands. Use these commands:

```bash
# Navigate to your project folder
cd C:\Users\91768\portfolio-website

# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Alternative: If you already have a GitHub repository URL

If you already created the repository, just run:

```bash
cd C:\Users\91768\portfolio-website
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

## Troubleshooting

If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Or use GitHub CLI: `gh auth login`
- Or use SSH: `git remote set-url origin git@github.com:YOUR_USERNAME/REPO_NAME.git`



