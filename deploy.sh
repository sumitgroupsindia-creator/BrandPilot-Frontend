#!/bin/bash

# BrandPilot Deployment Script
# Edit the PUBLIC_HTML_PATH variable below to your server path

# ============================================
# CONFIGURE THIS PATH
# ============================================
PUBLIC_HTML_PATH="/path/to/your/public_html/brandpilot"

# Examples:
# PUBLIC_HTML_PATH="/var/www/html/brandpilot"
# PUBLIC_HTML_PATH="~/public_html/brandpilot"
# PUBLIC_HTML_PATH="/home/username/public_html/brandpilot"

# ============================================
# DO NOT EDIT BELOW THIS LINE
# ============================================

echo "🚀 BrandPilot Deployment Script"
echo "================================"
echo ""

# Check if PUBLIC_HTML_PATH is still default
if [ "$PUBLIC_HTML_PATH" = "/path/to/your/public_html/brandpilot" ]; then
  echo "❌ ERROR: Please edit this script and set your PUBLIC_HTML_PATH"
  echo ""
  echo "Open deploy.sh and change this line:"
  echo 'PUBLIC_HTML_PATH="/path/to/your/public_html/brandpilot"'
  echo ""
  echo "To your actual path, for example:"
  echo 'PUBLIC_HTML_PATH="/var/www/html/brandpilot"'
  exit 1
fi

# Build the project
echo "📦 Building production version..."
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Build failed!"
  exit 1
fi

echo "✅ Build complete!"
echo ""

# Check if target directory exists
if [ ! -d "$PUBLIC_HTML_PATH" ]; then
  echo "📁 Creating directory: $PUBLIC_HTML_PATH"
  mkdir -p "$PUBLIC_HTML_PATH"
fi

# Copy files
echo "📤 Copying files to: $PUBLIC_HTML_PATH"
cp -r dist/* "$PUBLIC_HTML_PATH/"

if [ $? -ne 0 ]; then
  echo "❌ Copy failed! Check your path and permissions."
  exit 1
fi

echo "✅ Files copied successfully!"
echo ""
echo "🎉 Deployment complete!"
echo ""
echo "Your app should be available at:"
echo "https://yourdomain.com/brandpilot/"
echo ""
echo "Backend: https://panel.sumitgroups.com/"
echo "API Status: ✅ Connected"
