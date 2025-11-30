# 🌏 IndiaInfoHub - Smart Travel Companion

Your AI-powered travel assistant for exploring India! Get real-time information, plan routes, find essential services, and more.

## 🚀 Live Demo

**Visit the live website:** [Coming Soon - Follow Quick Deploy Guide]

---

## ✨ Features

- 🗺️ **Smart Route Planning** - AI-powered route suggestions with Google Maps integration
- 📰 **News & Updates** - Real-time news from across India
- 🏥 **Essential Services** - Find hospitals, ATMs, restaurants, hotels nearby
- 🚨 **Emergency Contacts** - Quick access to emergency services
- 🌤️ **Weather Information** - Live weather updates for any location
- 🎯 **Location-based Search** - Search any place in India
- 🤖 **AI Voice Agent** - Interactive travel assistant

---

## 🚀 Deploy Your Own

### Quick Deploy (5 minutes)

Choose your preferred platform:

#### Option 1: Render (Recommended - Free)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com)

1. Fork this repository
2. Sign up on [Render](https://render.com)
3. Click "New Web Service" → Connect GitHub
4. Add environment variables (see below)
5. Deploy!

Your URL: `https://your-app.onrender.com`

#### Option 2: Vercel (Fastest)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm install -g vercel
vercel login
vercel
```

Your URL: `https://your-app.vercel.app`

#### Option 3: Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app)

1. Sign up on [Railway](https://railway.app)
2. Click "Deploy from GitHub repo"
3. Add environment variables
4. Deploy!

Your URL: `https://your-app.up.railway.app`

### 📋 Environment Variables

Add these to your deployment platform:

```env
NODE_ENV=production
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
GEMINI_API_KEY=your_gemini_api_key
GNEWS_API_KEY=your_gnews_api_key
```

**Getting API Keys:**
- Google Maps: [console.cloud.google.com](https://console.cloud.google.com)
- Gemini AI: [ai.google.dev](https://ai.google.dev)
- GNews: [gnews.io](https://gnews.io)

---

## 💻 Local Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/IndiaInfoHub.git
cd IndiaInfoHub

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Add your API keys to .env

# Run development server
npm run dev
```

Open [http://localhost:5000](http://localhost:5000)

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
IndiaInfoHub/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and data
├── server/              # Express backend
│   ├── routes.ts        # API routes
│   ├── google-maps.ts   # Google Maps integration
│   └── openai.ts        # AI integration
├── shared/              # Shared types and schemas
└── public/              # Static assets
```

---

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- TailwindCSS + shadcn/ui
- TanStack React Query
- Wouter (routing)
- Leaflet (maps)

**Backend:**
- Express.js
- Google Maps API
- Google Gemini AI
- GNews API

---

## 📱 Features in Detail

### Route Planner
- Multiple route options with alternatives
- Real-time traffic updates
- Distance and duration calculations
- Cost estimation (fuel + tolls)
- Direct navigation to Google Maps

### Essential Services
- 25+ service types
- Real-time data from Google Places
- Distance-based filtering
- Rating and reviews
- Direct navigation

### News Section
- AI-curated recommendations
- Popular news across India
- Traffic and travel updates
- Regional news coverage

### Emergency
- Quick access to emergency numbers
- Nearest hospitals and police stations
- Ambulance and fire services
- State-specific contacts

---

## 🔧 Configuration

### API Setup

1. **Google Maps API:**
   - Enable Maps JavaScript API
   - Enable Places API
   - Enable Directions API
   - Enable Geocoding API

2. **Gemini AI:**
   - Get API key from Google AI Studio
   - Enable Gemini Pro model

3. **GNews API:**
   - Sign up for free tier
   - Get API key

---

## 📝 Deployment Checklist

- [ ] Fork/clone repository
- [ ] Set up API keys
- [ ] Configure environment variables
- [ ] Push to GitHub
- [ ] Connect to deployment platform
- [ ] Add environment variables in platform dashboard
- [ ] Deploy!
- [ ] Test live URL

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

---

## 🆘 Support

Need help deploying? Check out:
- [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) - 5-minute deployment guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed deployment options

---

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Built with ❤️ for travelers in India**
