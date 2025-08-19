# AI Health Symptom Checker & Doctor Finder 🏥

A full-stack web application that helps users analyze their symptoms using AI and find nearby healthcare providers.

## 🚀 Features

- **AI Symptom Analysis**: Uses Google Gemini API to analyze symptoms and provide possible conditions with severity levels
- **Doctor Finder**: Google Maps integration to locate nearby hospitals and doctors
- **User Authentication**: Firebase Authentication with Google and email login
- **Query History**: MongoDB Atlas storage for user queries and history
- **Responsive Design**: Clean, modern UI with vanilla CSS

## 🏗️ Project Structure

```
ai-health-symptom-checker/
├── frontend/                 # React app (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API calls
│   │   ├── styles/           # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── routes/           # API routes
│   │   ├── controllers/      # Business logic
│   │   ├── models/           # MongoDB schemas
│   │   ├── utils/            # Helper functions
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Google Cloud Platform account (for Gemini AI and Maps APIs)
- Firebase project

### Environment Variables

Create `.env` files in the backend directory:

```env
GEMINI_API_KEY=your_gemini_api_key
MAPS_API_KEY=your_google_maps_api_key
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
FIREBASE_API_KEY=your_firebase_api_key
```

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install:all
   ```

3. Start development servers:
   ```bash
   npm run dev
   ```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy the dist/ folder to Vercel
```

### Backend (Render/Railway)
- Deploy the backend/ folder
- Set environment variables
- Start command: `node src/server.js`

## 🔑 API Endpoints

- `POST /api/ai` - Analyze symptoms using Gemini AI
- `GET /api/places` - Find nearby healthcare providers
- `POST /api/queries` - Save user query to database
- `GET /api/queries/:userId` - Get user query history

## 🛠️ Technologies Used

- **Frontend**: React, Vite, Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **AI**: Google Gemini API
- **Maps**: Google Maps API
- **Authentication**: Firebase Auth
- **Deployment**: Vercel (Frontend), Render (Backend)# ai-symptom-analyzer
