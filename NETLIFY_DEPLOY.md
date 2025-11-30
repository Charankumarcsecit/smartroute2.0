# 🚀 Deploy to Netlify - Complete Guide

## Method 1: Netlify Website (Easiest - 3 Minutes)

### Step 1: Prepare Your Code

First, install the required dependency:

```powershell
npm install serverless-http
```

Then push to GitHub:

```powershell
git add .
git commit -m "Add Netlify deployment config"
git push
```

### Step 2: Deploy on Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up" (use GitHub login)
3. Click "Add new site" → "Import an existing project"
4. Choose "Deploy with GitHub"
5. Select your `IndiaInfoHub` repository
6. Netlify will auto-detect settings from `netlify.toml`
7. Click "Show advanced" → "New variable" and add:
   - `GOOGLE_MAPS_API_KEY` = `AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw`
   - `GEMINI_API_KEY` = your_key
   - `GNEWS_API_KEY` = your_key
   - `NODE_ENV` = `production`
8. Click "Deploy site"

### Step 3: Get Your Live Link!

**✅ Your website will be live at:** `https://your-site-name.netlify.app`

You can customize the URL in Site Settings → Domain Management

---

## Method 2: Netlify CLI (1 Minute)

### Quick Deploy:

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# Follow prompts:
# - Create & configure a new site
# - Team: Your team
# - Site name: india-info-hub (or choose your own)
# - Build command: npm run build
# - Publish directory: dist/public

# Add environment variables
netlify env:set GOOGLE_MAPS_API_KEY "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw"
netlify env:set GEMINI_API_KEY "your_gemini_key"
netlify env:set GNEWS_API_KEY "your_gnews_key"
netlify env:set NODE_ENV "production"

# Deploy to production
netlify deploy --prod
```

**✅ Your live link will be shown in terminal!**

---

## Method 3: Drag & Drop (No Git Required!)

### Build Locally:

```powershell
# Build your app
npm run build

# The build creates a 'dist' folder
```

### Deploy:

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `dist/public` folder to the drop zone
3. Wait for upload to complete

**✅ Instant live link:** `https://random-name-123.netlify.app`

⚠️ Note: This method is great for testing, but you'll need to manually redeploy for updates.

---

## 🎯 Netlify Features

**Why choose Netlify?**
- ✅ **Free tier** - 100GB bandwidth/month
- ✅ **Instant deployment** - Live in seconds
- ✅ **Auto HTTPS** - Free SSL certificate
- ✅ **Continuous deployment** - Auto-updates from GitHub
- ✅ **Serverless functions** - Backend API support
- ✅ **Custom domains** - Use your own domain
- ✅ **Fast CDN** - Global edge network
- ✅ **No cold starts** - Unlike some free platforms

---

## 📝 What I Created For You

1. **`netlify.toml`** - Build and deployment configuration
2. **`netlify/functions/api.ts`** - Serverless function for your backend

These files tell Netlify:
- How to build your app
- Where your backend API is
- How to handle routing
- Environment settings

---

## 🔧 Configuration Details

Your `netlify.toml` includes:

```toml
[build]
  command = "npm install && npm run build"
  publish = "dist/public"
  
[build.environment]
  NODE_VERSION = "18"
```

This ensures:
- ✅ Dependencies are installed
- ✅ App is built correctly
- ✅ Correct Node.js version is used
- ✅ API routes work properly
- ✅ SPA routing works (all routes go to index.html)

---

## 🚀 After Deployment

Once deployed, you'll get:

**Live URL:** `https://your-app-name.netlify.app`

**Features:**
- 🌍 Accessible worldwide
- 🔒 HTTPS enabled
- 📱 Mobile-friendly
- ⚡ Fast CDN delivery
- 🔄 Auto-updates from GitHub

---

## 🎨 Customize Your URL

After deployment:

1. Go to your site dashboard on Netlify
2. Click "Site settings" → "Domain management"
3. Click "Options" → "Edit site name"
4. Change to: `india-info-hub` or anything you like
5. Your new URL: `https://india-info-hub.netlify.app`

Or add a custom domain:
1. Click "Add custom domain"
2. Enter your domain (e.g., `mysite.com`)
3. Follow DNS setup instructions

---

## 🔄 Update Your Site

Whenever you make changes:

```powershell
git add .
git commit -m "Updated features"
git push
```

Netlify automatically:
1. Detects the push
2. Builds your app
3. Deploys the new version
4. Updates your live site

**Total time:** ~1 minute

---

## 📊 Monitor Your Site

After deployment, you can:
- View build logs
- Check analytics
- Monitor errors
- See visitor stats
- Review deployment history

All from your Netlify dashboard!

---

## 🆘 Troubleshooting

**Build fails?**
```powershell
# Test build locally first
npm run build

# If it works locally, check:
# - Environment variables are set on Netlify
# - Node version is 18+
```

**API not working?**
- Make sure serverless-http is installed
- Check environment variables in Netlify dashboard
- Review function logs in Netlify dashboard

**404 errors?**
- The `netlify.toml` redirects handle this
- All routes redirect to index.html for SPA support

---

## 💡 Pro Tips

1. **Custom domain:** Add your own domain for free
2. **Branch deploys:** Each git branch gets its own URL
3. **Deploy previews:** Pull requests get preview URLs
4. **Environment variables:** Different values for dev/prod
5. **Analytics:** Enable Netlify Analytics for visitor insights

---

## 🎉 You're Ready!

Choose your deployment method and your site will be live in minutes!

**Recommended:** Use Method 1 (Netlify Website) for the easiest experience with continuous deployment.

Your IndiaInfoHub will be accessible 24/7 from anywhere! 🌍✨
