# 🚀 Deploy to Netlify - Quick Start

## ✅ What I've Set Up For You

I've configured everything needed for Netlify deployment:

1. ✅ **netlify.toml** - Deployment configuration
2. ✅ **netlify/functions/api.ts** - Serverless backend
3. ✅ **serverless-http** - Package installed

---

## 🎯 3 Ways to Deploy (Choose One)

### **Option 1: Netlify CLI** (Fastest - 1 Minute)

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# When prompted:
# - Build command: npm run build
# - Publish directory: dist/public
# - Functions directory: netlify/functions
```

**Then add your API keys:**
```powershell
netlify env:set GOOGLE_MAPS_API_KEY "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw"
netlify env:set GEMINI_API_KEY "your_key"
netlify env:set GNEWS_API_KEY "your_key"
netlify env:set NODE_ENV "production"
```

**✅ You'll get your live URL instantly!**

---

### **Option 2: Netlify Website** (Easiest - 3 Minutes)

1. **Upload to GitHub:**
   ```powershell
   git init
   git add .
   git commit -m "Ready for Netlify"
   git remote add origin https://github.com/YOUR_USERNAME/IndiaInfoHub.git
   git push -u origin main
   ```

2. **Deploy on Netlify:**
   - Go to https://netlify.com
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository
   - Settings auto-detected from `netlify.toml`
   - Add environment variables (the API keys)
   - Click "Deploy"

**✅ Live URL:** `https://your-app.netlify.app`

---

### **Option 3: Drag & Drop** (No Git - 2 Minutes)

```powershell
# Build locally
npm run build
```

Then:
1. Go to https://app.netlify.com/drop
2. Drag `dist/public` folder
3. Your site is live!

⚠️ Note: Manual redeployment needed for updates

---

## 🔑 Environment Variables Needed

Add these in Netlify dashboard or via CLI:

```
GOOGLE_MAPS_API_KEY = AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw
GEMINI_API_KEY = your_gemini_api_key
GNEWS_API_KEY = your_gnews_api_key
NODE_ENV = production
```

---

## 🎉 After Deployment

**Your permanent URL:**
- `https://india-info-hub.netlify.app`
- Or customize it in site settings!

**Features:**
- ✅ 100GB bandwidth/month (free)
- ✅ Auto HTTPS
- ✅ Auto-deploys from GitHub
- ✅ Custom domain support
- ✅ No cold starts
- ✅ Global CDN

---

## 📱 Share Your Link

Once live, your website:
- Works 24/7 from anywhere 🌍
- Can be shared with anyone 🔗
- Updates automatically when you push to GitHub 🔄
- Has professional HTTPS security 🔒

---

## 🆘 Quick Help

**Build fails?**
- Make sure `serverless-http` is installed: `npm install serverless-http`

**Functions not working?**
- Check environment variables are set
- Review function logs in Netlify dashboard

**Want to update?**
- Just push to GitHub: `git push`
- Netlify auto-deploys!

---

**Ready? Pick a method above and deploy now!** 🚀
