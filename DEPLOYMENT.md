# 🚀 IndiaInfoHub Deployment Guide

## Quick Deploy Options

### Option 1: Render (Recommended - Easiest & Free) ⭐

**Steps:**
1. Go to [render.com](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repository or upload this project
4. Render will auto-detect `render.yaml` settings
5. Add environment variables in Render dashboard:
   - `GOOGLE_MAPS_API_KEY` = `AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw`
   - `GEMINI_API_KEY` = (your Gemini API key)
   - `GNEWS_API_KEY` = (your GNews API key)
6. Click "Create Web Service"

**Your live URL:** `https://india-info-hub.onrender.com`

**Benefits:**
- ✅ Free tier available
- ✅ Auto-deploys from GitHub
- ✅ Easy environment variable management
- ✅ Built-in SSL/HTTPS
- ⚠️ Free tier sleeps after inactivity (wakes in ~30 seconds)

---

### Option 2: Railway

**Steps:**
1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables:
   ```
   GOOGLE_MAPS_API_KEY=AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw
   GEMINI_API_KEY=your_key_here
   GNEWS_API_KEY=your_key_here
   NODE_ENV=production
   ```
5. Railway auto-detects Node.js and deploys

**Your live URL:** `https://india-info-hub.up.railway.app`

**Benefits:**
- ✅ $5 free credit monthly
- ✅ Fast deployment
- ✅ Always-on (no sleep)
- ✅ Great performance

---

### Option 3: Vercel (Alternative)

**Steps:**
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login and deploy:
   ```bash
   vercel login
   vercel
   ```

3. Add environment variables:
   ```bash
   vercel env add GOOGLE_MAPS_API_KEY
   vercel env add GEMINI_API_KEY
   vercel env add GNEWS_API_KEY
   ```

4. Deploy to production:
   ```bash
   vercel --prod
   ```

**Your live URL:** `https://india-info-hub.vercel.app`

---

### Option 4: GitHub Pages + Backend on Render

For a split deployment:

**Backend (API) - Render:**
1. Deploy backend only on Render (follow Option 1)
2. Get backend URL: `https://india-info-hub-api.onrender.com`

**Frontend - GitHub Pages:**
1. Update API endpoints to point to Render backend
2. Build frontend: `npm run build`
3. Deploy `dist/public` folder to GitHub Pages

---

## 🔧 Environment Variables Required

Make sure to set these on your chosen platform:

```env
NODE_ENV=production
GOOGLE_MAPS_API_KEY=AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw
GEMINI_API_KEY=your_gemini_api_key_here
GNEWS_API_KEY=your_gnews_api_key_here
```

---

## 📝 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All environment variables are ready
- [ ] API keys are valid and have billing enabled (if required)
- [ ] `package.json` has correct start script
- [ ] Database is set up (if using external DB)
- [ ] Build command works locally: `npm run build`
- [ ] Start command works: `npm start`

---

## 🎯 Recommended Choice

**For beginners:** Use **Render** (Option 1)
- Simple one-click deployment
- Free tier available
- Auto-deploys when you push to GitHub
- Your app will be live at a permanent URL

**For production:** Use **Railway** (Option 2)
- Better performance
- No cold starts
- More generous free tier
- Professional-grade hosting

---

## 🔗 Getting Your Live Link

After deployment, you'll get a permanent URL like:
- Render: `https://india-info-hub.onrender.com`
- Railway: `https://india-info-hub.up.railway.app`
- Vercel: `https://india-info-hub.vercel.app`

This link will work 24/7 from anywhere in the world! 🌍

---

## 🆘 Troubleshooting

**Build fails:**
- Check that all dependencies are in `package.json`
- Ensure Node version is compatible (18.x or higher)

**App doesn't start:**
- Verify environment variables are set
- Check build logs for errors

**API errors:**
- Confirm API keys are correct
- Check API quotas haven't been exceeded

---

## 📱 After Deployment

Once deployed, you can:
1. Share your link with anyone
2. Access it from any device
3. Add it to your phone's home screen
4. Share on social media

Your app is now live! 🎉
