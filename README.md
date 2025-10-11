# AI Health Symptom Checker & Doctor Finder

A comprehensive full-stack web application that leverages AI to analyze health symptoms and helps users locate nearby healthcare providers using interactive maps.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [System Flowcharts](#system-flowcharts)
- [Installation Guide](#installation-guide)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Overview

This application provides users with an AI-powered symptom analysis tool that:
- Analyzes symptoms using Google's Gemini AI
- Provides possible medical conditions with severity ratings
- Offers personalized recommendations
- Locates nearby healthcare facilities using OpenStreetMap
- Maintains user query history for tracking health concerns over time

## Features

### Core Features
- **AI-Powered Analysis**: Utilizes Google Gemini AI to analyze symptoms and provide intelligent health insights
- **Symptom Analysis**: Detailed analysis including possible conditions, severity levels, and urgency assessment
- **Healthcare Finder**: Locates nearby hospitals, clinics, doctors, and pharmacies using free OpenStreetMap data
- **Interactive Map**: Visualizes healthcare facilities on an interactive Leaflet map with custom markers
- **User Authentication**: Simple localStorage-based authentication system (no external dependencies)
- **Query History**: Saves user queries and analysis results for future reference
- **Responsive Design**: Mobile-first design that works seamlessly across all devices
- **Real-time Updates**: Instant symptom analysis and location-based search results

### User Interface Features
- Clean, modern UI with intuitive navigation
- Loading states and error handling
- Medical disclaimer notices
- Severity-based color coding
- Distance calculations for nearby facilities

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           React Frontend (Vite)                         │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐    │   │
│  │  │  Pages   │  │Components│  │  Services/API    │    │   │
│  │  └──────────┘  └──────────┘  └──────────────────┘    │   │
│  │                                                         │   │
│  │  Authentication (localStorage) | Leaflet Maps          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────┬───────────────────────────────────────────┘
                      │ HTTPS/REST API
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Node.js Backend (Express)                     │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │     API Routes     │    Controllers    │  Middleware    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│         ┌────────────────────┼────────────────────┐            │
│         ▼                    ▼                    ▼            │
│  ┌──────────────┐  ┌────────────────┐  ┌──────────────────┐  │
│  │  Gemini AI   │  │  OpenStreetMap │  │   MongoDB Atlas  │  │
│  │   Analysis   │  │  Overpass API  │  │   (Queries DB)   │  │
│  └──────────────┘  └────────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Component Architecture

```
Frontend Structure:
├── src/
│   ├── pages/            (Route pages: Home, Login, Doctors, Results)
│   ├── components/       (Reusable UI components)
│   ├── contexts/         (React Context for state management)
│   ├── services/         (API communication layer)
│   └── styles/           (CSS modules and global styles)

Backend Structure:
├── src/
│   ├── routes/           (API endpoint definitions)
│   ├── controllers/      (Business logic handlers)
│   ├── models/           (MongoDB schemas)
│   ├── middleware/       (Request validation & error handling)
│   └── utils/            (Helper functions)
```

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI library |
| Vite | 5.0.8 | Build tool & dev server |
| React Router | 6.8.1 | Client-side routing |
| Leaflet | 1.9.4 | Interactive maps |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Runtime environment |
| Express | 4.18.2 | Web framework |
| MongoDB | Latest | Database |
| Mongoose | 8.0.3 | ODM for MongoDB |
| Google Gemini AI | 0.2.1 | AI analysis |

### External APIs
- **Google Gemini AI**: Symptom analysis and medical insights
- **OpenStreetMap Overpass API**: Healthcare facility location data (100% free)
- **Leaflet**: Open-source mapping library (no API key required)

## System Flowcharts

### 1. User Authentication Flow

```
┌─────────────┐
│   User      │
│  Arrives    │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│ Check localStorage│
│  for saved user  │
└────┬────────┬────┘
     │        │
     │Yes     │No
     │        │
     ▼        ▼
┌─────────┐  ┌──────────────┐
│ Load    │  │ Show Login/  │
│ User    │  │ Signup Page  │
└────┬────┘  └──────┬───────┘
     │              │
     │              ▼
     │       ┌──────────────┐
     │       │ User Submits │
     │       │ Credentials  │
     │       └──────┬───────┘
     │              │
     │              ▼
     │       ┌──────────────────┐
     │       │ Validate & Store │
     │       │  in localStorage │
     │       └──────┬───────────┘
     │              │
     └──────────────┘
            │
            ▼
    ┌────────────────┐
    │ Redirect to    │
    │  Home Page     │
    └────────────────┘
```

### 2. Symptom Analysis Flow

```
┌──────────────┐
│    User      │
│ Enters       │
│ Symptoms     │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Frontend        │
│  Validates Input │
└────────┬─────────┘
         │
         ▼
┌──────────────────────┐
│  POST /api/ai        │
│  {symptoms, age,     │
│   gender, userId}    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────┐
│  Backend Controller      │
│  - Receives request      │
│  - Prepares prompt       │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│   Google Gemini AI       │
│   - Analyzes symptoms    │
│   - Returns structured   │
│     JSON response        │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Backend Processing      │
│  - Parse AI response     │
│  - Validate structure    │
│  - Add metadata          │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Save to MongoDB         │
│  (if user authenticated) │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Return JSON Response    │
│  {success, analysis,     │
│   timestamp, userId}     │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Frontend Displays       │
│  - Possible conditions   │
│  - Severity level        │
│  - Recommendations       │
│  - Medical disclaimer    │
└──────────────────────────┘
```

### 3. Healthcare Facility Finder Flow

```
┌─────────────────┐
│  User Clicks    │
│ "Find Nearby    │
│   Doctors"      │
└────────┬────────┘
         │
         ▼
┌──────────────────────┐
│  Request Browser     │
│  Geolocation API     │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│  User Grants         │
│  Location Permission │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────────┐
│  GET /api/places?        │
│  lat={lat}&lng={lng}&    │
│  radius=5000             │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────────┐
│  Backend queries             │
│  OpenStreetMap Overpass API  │
│  - hospitals                 │
│  - clinics                   │
│  - doctors                   │
│  - pharmacies                │
│  - dentists                  │
└──────────┬───────────────────┘
           │
           ▼
┌────────────────────────────┐
│  Process Results           │
│  - Calculate distances     │
│  - Sort by proximity       │
│  - Format addresses        │
│  - Limit to 20 results    │
└──────────┬─────────────────┘
           │
           ▼
┌────────────────────────────┐
│  Return JSON Response      │
│  {success, places[],       │
│   count, searchParams}     │
└──────────┬─────────────────┘
           │
           ▼
┌────────────────────────────┐
│  Frontend Renders          │
│  - Leaflet Map             │
│  - Custom markers          │
│  - Facility list           │
│  - Distance info           │
└────────────────────────────┘
```

### 4. Data Flow Diagram

```
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Frontend   │◄───────►│   Backend    │◄───────►│   Gemini AI  │
│   (React)    │  REST   │   (Express)  │  API    │   (Google)   │
└──────┬───────┘         └──────┬───────┘         └──────────────┘
       │                        │
       │                        ▼
       │                 ┌──────────────┐
       │                 │   MongoDB    │
       │                 │   Atlas      │
       │                 └──────────────┘
       │
       ▼                        ▲
┌──────────────┐               │
│ localStorage │               │
│  - User Auth │               │
│  - Temp Data │               │
└──────────────┘               │
       │                       │
       ▼                       ▼
┌──────────────┐         ┌──────────────┐
│   Leaflet    │◄───────►│ OpenStreetMap│
│   Maps       │  Tiles  │ Overpass API │
└──────────────┘         └──────────────┘
```

## Installation Guide

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** (free tier available)
- **Google Gemini API Key** (free tier available)

### Step-by-Step Installation

#### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd ai-health-symptom-checker
```

#### Step 2: Install Dependencies

```bash
npm run install:all
```

This command installs dependencies for both frontend and backend.

Alternatively, install manually:

```bash
npm install

cd frontend
npm install

cd ../backend
npm install
```

#### Step 3: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" and choose "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Replace `myFirstDatabase` with your database name

#### Step 4: Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

#### Step 5: Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env
```

Add the following content to `backend/.env`:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
MONGO_URI=your_mongodb_connection_string_here
NODE_ENV=development
```

#### Step 6: Start the Application

From the root directory:

```bash
npm run dev
```

This starts both frontend and backend servers concurrently.

Alternatively, start them separately:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

#### Step 7: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

The backend API runs on:
```
http://localhost:5000
```

## Configuration

### Frontend Configuration

The frontend uses Vite and can be configured via `frontend/vite.config.js`:

```javascript
export default {
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
}
```

### Backend Configuration

Environment variables in `backend/.env`:

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Backend server port | No (default: 5000) |
| GEMINI_API_KEY | Google Gemini API key | Yes |
| MONGO_URI | MongoDB connection string | Yes |
| NODE_ENV | Environment (development/production) | No |

### API Rate Limiting

The backend includes rate limiting:
- 100 requests per 15 minutes per IP
- Configurable in `backend/src/server.js`

## Usage

### 1. User Registration/Login

1. Click "Login" in the navigation
2. Choose "Sign Up" if you're a new user
3. Enter email and password
4. Submit to create account

### 2. Symptom Analysis

1. Navigate to the home page
2. Enter your symptoms in the text area
3. Optionally provide age and gender
4. Click "Analyze Symptoms"
5. View results including:
   - Possible conditions
   - Severity assessment
   - Recommendations
   - Medical disclaimer

### 3. Finding Nearby Doctors

1. After receiving analysis, click "Find Nearby Doctors"
2. Grant location permission when prompted
3. View interactive map with healthcare facilities
4. Click markers for facility details
5. View list of facilities with distances

### 4. Query History

1. Login to your account
2. Navigate to "History" (if implemented)
3. View past symptom analyses
4. Click on any entry to see details

## API Documentation

### Endpoints

#### POST /api/ai
Analyze symptoms using AI

**Request Body:**
```json
{
  "symptoms": "headache and fever",
  "age": 30,
  "gender": "male",
  "userId": "optional_user_id"
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "possibleConditions": [
      {
        "name": "Common Cold",
        "description": "Viral infection...",
        "probability": 75
      }
    ],
    "severity": "medium",
    "urgency": "low",
    "recommendations": [
      "Rest and stay hydrated",
      "Take over-the-counter pain relievers"
    ],
    "disclaimer": "This is for informational purposes..."
  },
  "timestamp": "2025-10-11T08:00:00.000Z"
}
```

#### GET /api/places
Find nearby healthcare facilities

**Query Parameters:**
- `lat` (required): Latitude
- `lng` (required): Longitude
- `radius` (optional): Search radius in meters (default: 5000, max: 10000)

**Response:**
```json
{
  "success": true,
  "places": [
    {
      "place_id": "123456",
      "name": "City Hospital",
      "vicinity": "123 Main St, City",
      "geometry": {
        "location": {
          "lat": 40.7128,
          "lng": -74.0060
        }
      },
      "distance": "1.2km",
      "types": ["hospital"]
    }
  ],
  "count": 15
}
```

#### POST /api/queries
Save user query

**Request Body:**
```json
{
  "userId": "user_id",
  "symptoms": "headache",
  "analysis": { ... },
  "timestamp": "2025-10-11T08:00:00.000Z"
}
```

#### GET /api/queries/:userId
Get user query history

**Response:**
```json
{
  "success": true,
  "queries": [ ... ]
}
```

## Project Structure

```
ai-health-symptom-checker/
│
├── frontend/
│   ├── public/
│   │   └── (static assets)
│   ├── src/
│   │   ├── components/
│   │   │   ├── DoctorList.jsx       # List view of healthcare facilities
│   │   │   ├── Header.jsx           # Navigation header
│   │   │   ├── Map.jsx              # Leaflet map component
│   │   │   ├── Results.jsx          # Analysis results display
│   │   │   └── SymptomForm.jsx      # Symptom input form
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   ├── pages/
│   │   │   ├── Doctors.jsx          # Doctors finder page
│   │   │   ├── Home.jsx             # Main landing page
│   │   │   ├── Login.jsx            # Login/signup page
│   │   │   └── Results.jsx          # Results page
│   │   ├── services/
│   │   │   ├── api.js               # API service layer
│   │   │   └── firebase.js          # (Deprecated - now localStorage)
│   │   ├── styles/
│   │   │   ├── globals.css          # Global styles
│   │   │   ├── utilities.css        # Utility classes
│   │   │   └── variables.css        # CSS variables
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── aiController.js      # AI analysis logic
│   │   │   ├── placesController.js  # Location search logic
│   │   │   └── queriesController.js # Query management logic
│   │   ├── middleware/
│   │   │   └── validation.js        # Request validation
│   │   ├── models/
│   │   │   └── Query.js             # MongoDB query schema
│   │   ├── routes/
│   │   │   ├── ai.js                # AI routes
│   │   │   ├── places.js            # Places routes
│   │   │   └── queries.js           # Queries routes
│   │   ├── utils/
│   │   │   └── geminiClient.js      # Gemini AI client
│   │   └── server.js                # Server entry point
│   ├── .env                         # Environment variables
│   ├── package.json
│   └── README.md
│
├── package.json                     # Root package.json (workspaces)
├── .gitignore
└── README.md                        # This file
```

## Key Features Explained

### 1. AI-Powered Symptom Analysis
The application uses Google's Gemini AI to analyze user-provided symptoms. The AI model:
- Processes natural language descriptions
- Identifies possible medical conditions
- Assesses severity and urgency
- Provides actionable recommendations
- Includes appropriate medical disclaimers

### 2. Free Mapping Solution
Unlike commercial solutions requiring API keys, this application uses:
- **Leaflet**: Open-source JavaScript mapping library
- **OpenStreetMap**: Free, community-driven map data
- **Overpass API**: Real-time OpenStreetMap data queries
- No API keys, no costs, no usage limits

### 3. Simple Authentication
localStorage-based authentication provides:
- No external dependencies
- Fast, instant login/logout
- Client-side data persistence
- Easy to understand and modify
- Suitable for prototypes and demos

### 4. Responsive Design
The UI adapts to all screen sizes:
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly controls
- Optimized for both phones and desktops

## Troubleshooting

### Common Issues

**1. "Cannot connect to backend"**
- Ensure backend server is running on port 5000
- Check if `MONGO_URI` is correctly set
- Verify MongoDB Atlas cluster is running

**2. "Gemini API error"**
- Verify API key is correct
- Check if you've exceeded free tier limits
- Ensure API key has proper permissions

**3. "No healthcare facilities found"**
- Try increasing search radius
- Verify location permissions granted
- Check internet connection
- Try a different location

**4. "Map not loading"**
- Check browser console for errors
- Verify Leaflet CSS is loaded
- Clear browser cache
- Try a different browser

**5. "Authentication not working"**
- Clear localStorage: `localStorage.clear()`
- Disable browser extensions
- Check browser privacy settings

## Performance Optimization

### Frontend Optimizations
- Lazy loading for routes
- Memoization for expensive computations
- Debouncing for user inputs
- Image optimization
- Code splitting

### Backend Optimizations
- Request rate limiting
- Response compression
- Database indexing
- Caching strategies
- Connection pooling

## Security Considerations

1. **API Keys**: Never commit API keys to version control
2. **Input Validation**: All user inputs are validated
3. **Rate Limiting**: Prevents API abuse
4. **CORS**: Properly configured for production
5. **Helmet**: Security headers enabled
6. **MongoDB**: Uses parameterized queries to prevent injection

## Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Vercel or Netlify

3. Set environment variables in hosting platform dashboard

### Backend Deployment (Render/Railway/Heroku)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables:
   - `GEMINI_API_KEY`
   - `MONGO_URI`
   - `NODE_ENV=production`
4. Deploy with start command: `node src/server.js`

### Environment Variables for Production

**Frontend (.env.production):**
```env
VITE_API_URL=https://your-backend-url.com/api
```

**Backend (.env):**
```env
PORT=5000
GEMINI_API_KEY=your_key
MONGO_URI=your_uri
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.com
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Coding Standards
- Use ES6+ syntax
- Follow Airbnb style guide
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Acknowledgments

- Google Gemini AI for powerful symptom analysis
- OpenStreetMap contributors for free mapping data
- Leaflet for excellent mapping library
- MongoDB for reliable database solution

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: your-email@example.com

---

**Medical Disclaimer**: This application is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

**Version**: 1.0.0
**Last Updated**: October 2025
