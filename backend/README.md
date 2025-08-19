# AI Health Symptom Checker - Backend API

This is the backend API for the AI Health Symptom Checker application, built with Node.js, Express, and MongoDB.

## 🚀 Features

- **AI Symptom Analysis**: Integration with Google Gemini API for intelligent symptom analysis
- **Healthcare Provider Search**: Google Maps Places API integration to find nearby doctors and hospitals
- **User Query Storage**: MongoDB integration to store and retrieve user query history
- **Security**: Helmet, CORS, rate limiting, and input validation
- **Error Handling**: Comprehensive error handling and logging
- **Health Checks**: Built-in health check endpoint for monitoring

## 🛠️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **AI**: Google Gemini API
- **Maps**: Google Maps Places API
- **Security**: Helmet, CORS, express-rate-limit
- **Environment**: dotenv for configuration

## 📁 Project Structure

```
backend/
├── src/
│   ├── controllers/          # Business logic
│   │   ├── aiController.js
│   │   ├── placesController.js
│   │   └── queriesController.js
│   ├── middleware/           # Custom middleware
│   │   └── validation.js
│   ├── models/              # MongoDB schemas
│   │   └── Query.js
│   ├── routes/              # API routes
│   │   ├── ai.js
│   │   ├── places.js
│   │   └── queries.js
│   ├── utils/               # Helper functions
│   │   └── geminiClient.js
│   ├── app.js               # Express app configuration
│   └── server.js            # Server entry point
├── .env.example             # Environment variables template
├── package.json
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites

- Node.js 18 or higher
- MongoDB Atlas account (or local MongoDB)
- Google Cloud Platform account with:
  - Gemini API access
  - Maps JavaScript API enabled
  - Places API enabled

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-health-checker?retryWrites=true&w=majority

# Google APIs
GEMINI_API_KEY=your_gemini_api_key_here
MAPS_API_KEY=your_google_maps_api_key_here

# Firebase (for client-side auth validation)
FIREBASE_PROJECT_ID=your_firebase_project_id

# CORS
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. For production:
   ```bash
   npm start
   ```

## 📚 API Endpoints

### Health Check
- **GET** `/health` - Server health status

### AI Analysis
- **POST** `/api/ai` - Analyze symptoms using Gemini AI
  ```json
  {
    "symptoms": "headache, fever, fatigue",
    "age": 25,
    "gender": "male",
    "userId": "user123"
  }
  ```

### Places Search
- **GET** `/api/places?lat=40.7128&lng=-74.0060&radius=5000` - Find nearby healthcare providers

### Query Management
- **POST** `/api/queries` - Save user query to database
- **GET** `/api/queries/:userId` - Get user query history

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Validates all incoming requests
- **Error Handling**: Secure error responses

## 🚀 Deployment

### Render Deployment

1. Connect your GitHub repository to Render
2. Set the build command: `npm install`
3. Set the start command: `npm start`
4. Add environment variables in Render dashboard
5. Deploy!

### Railway Deployment

1. Connect your GitHub repository to Railway
2. Railway will auto-detect the Node.js app
3. Add environment variables in Railway dashboard
4. Deploy!

## 📊 Monitoring

The API includes a health check endpoint at `/health` that returns:

```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "environment": "production"
}
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Check API health
curl http://localhost:5000/health
```

## 📝 API Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error type",
  "message": "Error description"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.