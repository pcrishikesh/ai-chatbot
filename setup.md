# 🚀 Chat App Setup Guide

## ✅ Current Status
- ✅ Backend server running on http://localhost:3200
- ✅ Frontend server running on http://localhost:3000
- ✅ Dependencies installed
- ✅ Basic configuration complete

## 🔧 Next Steps

### 1. Configure OpenRouter AI (Optional but Recommended)

To enable real AI responses, you need to:

1. **Get OpenRouter API Key**:
   - Visit [OpenRouter.ai](https://openrouter.ai/)
   - Create a free account
   - Generate an API key from your dashboard

2. **Update Backend Configuration**:
   ```bash
   # Edit the .env file in chat-backend folder
   nano chat-backend/.env
   ```
   
   Replace `your-openrouter-api-key-here` with your actual API key:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-your-actual-api-key-here
   ```

3. **Restart Backend** (if you added the API key):
   ```bash
   cd chat-backend
   npm run dev
   ```

### 2. Test the Application

1. **Open the app**: http://localhost:3000
2. **Sign up** for a new account
3. **Login** with your credentials
4. **Start chatting** with the AI!

### 3. Test AI Service Status

Check if AI is working:
```bash
curl http://localhost:3200/api/health/ai
```

## 🧪 Testing Commands

### Test Backend Health
```bash
curl http://localhost:3200/api/health
```

### Test AI Service
```bash
curl http://localhost:3200/api/health/ai
```

### Test User Registration
```bash
curl -X POST http://localhost:3200/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

## 🎯 Features Available

### ✅ Working Features
- User registration and login
- JWT authentication
- Chat interface
- Message history
- Real-time messaging
- AI responses (if OpenRouter configured)
- Health monitoring

### 🔧 Without OpenRouter API Key
- App works with simulated AI responses
- All other features function normally
- You can still test the full chat experience

## 🐛 Troubleshooting

### Backend Issues
```bash
# Check if backend is running
curl http://localhost:3200/api/health

# Check backend logs
cd chat-backend
npm run dev
```

### Frontend Issues
```bash
# Check if frontend is running
curl http://localhost:3000

# Restart frontend
cd chat-frontend
npm run dev
```

### Database Issues
- Make sure MongoDB is running locally
- Or use MongoDB Atlas connection string in .env

### AI Service Issues
- Check if OPENROUTER_API_KEY is set correctly
- Verify API key is valid at OpenRouter dashboard
- Check API usage limits

## 📱 How to Use

1. **Visit**: http://localhost:3000
2. **Sign Up**: Create a new account
3. **Login**: Use your credentials
4. **Chat**: Start a conversation with the AI
5. **History**: View your chat history in the sidebar
6. **New Chat**: Click the + button to start a new conversation

## 🎉 You're Ready!

Your MERN stack chat application is now fully functional! The app demonstrates:
- Modern React with Next.js
- Express.js backend with MongoDB
- JWT authentication
- Real AI integration
- Responsive design
- Error handling
- Health monitoring

Happy coding! 🚀
