#!/bin/bash

# FlashImagePreview.xyz - Automated Deployment Script
# This script handles git operations for the website

set -e  # Exit on any error

echo "🚀 FlashImagePreview.xyz Deployment Script"
echo "=========================================="

# Check if we're in the right directory
if [[ ! -f "index.html" || ! -f "ads.txt" ]]; then
    echo "❌ Error: Not in the flashimagepreview.xyz directory"
    exit 1
fi

# Check for changes
if [[ -z $(git status --porcelain) ]]; then
    echo "ℹ️  No changes to commit"
    exit 0
fi

# Get current timestamp
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

# Add all changes
echo "📁 Adding files to Git..."
git add .

# Check if there are staged changes
if [[ -z $(git diff --cached --name-only) ]]; then
    echo "ℹ️  No staged changes to commit"
    exit 0
fi

# Create commit message
COMMIT_MSG="Update FlashImagePreview.xyz - $TIMESTAMP

Automatic deployment with latest changes

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>"

# Commit changes
echo "💾 Committing changes..."
git commit -m "$COMMIT_MSG"

# Push to remote
echo "🌐 Pushing to GitHub..."
git push origin main

echo "✅ Deployment completed successfully!"
echo "🔗 Repository: https://github.com/CharlieLZ/flashimagepreview.xyz"
echo "📊 Check deployment status at your hosting provider"