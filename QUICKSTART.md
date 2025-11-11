# 🚀 CareLink System - Quick Start Guide

## Backend Setup (Server)

### 1. Install Dependencies
```powershell
cd server
npm install
```

### 2. Setup MongoDB

#### Option A: Using MongoDB Locally
- Download from https://www.mongodb.com/try/download/community
- Install and run MongoDB
- Default connection: `mongodb://localhost:27017/carelink`

#### Option B: Using MongoDB Atlas (Cloud)
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update `.env` with your connection string

### 3. Configure Environment
The `.env` file is already created with defaults. For production, update:
- `JWT_SECRET` - Change to a strong random string
- `MONGODB_URI` - Update with your MongoDB connection string

### 4. Seed Test Data (Optional)
```powershell
node seed.js
```

This creates 3 test users:
- **Caregiver**: caregiver@example.com / password123
- **Senior**: senior@example.com / password123
- **Admin**: admin@example.com / password123

### 5. Start the Server
```powershell
npm start
```

Server runs on: `http://localhost:5000`

---

## Frontend Setup (Client)

### 1. Install Dependencies
```powershell
cd client
npm install
```

### 2. Start the Development Server
```powershell
npm run dev
```

Frontend runs on: `http://localhost:3000`

---

## Testing the Login

### Test Credentials (if you ran seed.js):

| Email | Password | Role |
|-------|----------|------|
| caregiver@example.com | password123 | Caregiver |
| senior@example.com | password123 | Senior |
| admin@example.com | password123 | Admin |

### Steps to Test:
1. Go to `http://localhost:3000`
2. Enter email and password from above
3. Click "Login"
4. You should be redirected to the Dashboard

---

## API Endpoints

### Public Endpoints
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/register` - Register new user

### Protected Endpoints (Requires JWT Token)
- `GET /api/auth/me` - Get current user info
- `GET /api/auth/logout` - Logout user

---

## Project Structure

```
carelink-system/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx   # Login page
│   │   │   └── Dashboard.jsx # Dashboard page
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                 # Express Backend
    ├── config/
    │   └── database.js     # MongoDB connection
    ├── models/
    │   └── User.js         # User schema
    ├── controllers/
    │   └── authController.js # Login/Register logic
    ├── middleware/
    │   └── auth.js         # JWT verification
    ├── routes/
    │   └── auth.js         # Auth routes
    ├── seed.js             # Test data
    ├── server.js           # Main server file
    └── package.json
```

---

## Using Postman to Test API

### 1. Login Request
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "caregiver@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "firstName": "John",
    "lastName": "Caregiver",
    "email": "caregiver@example.com",
    "role": "caregiver"
  }
}
```

### 2. Get Current User (Protected)
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <paste_token_here>
```

---

## Running Both Servers

You'll need two terminal windows:

**Terminal 1 (Backend):**
```powershell
cd server
npm start
```

**Terminal 2 (Frontend):**
```powershell
cd client
npm run dev
```

---

## Common Issues & Solutions

### ❌ MongoDB Connection Error
**Solution:** 
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

### ❌ CORS Error
**Solution:**
- Backend runs on port 5000
- Frontend runs on port 3000
- CORS is already enabled in server.js

### ❌ Token Invalid/Expired
**Solution:**
- Token expires after 7 days (set in JWT_EXPIRE)
- User needs to login again to get new token
- Check localStorage has valid token

### ❌ Port Already in Use
**Solution:**
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
```

---

## Security Checklist

- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ JWT tokens for stateless auth
- ✅ Protected routes verify tokens
- ⚠️ **TODO:** Change JWT_SECRET in production
- ⚠️ **TODO:** Add HTTPS in production
- ⚠️ **TODO:** Never commit .env with secrets
- ⚠️ **TODO:** Add rate limiting
- ⚠️ **TODO:** Add email verification

---

## Next Features to Implement

1. ✅ User Registration Page
2. ✅ JWT Authentication
3. ⬜ Password Reset Flow
4. ⬜ User Profile Page
5. ⬜ Role-Based Dashboards
6. ⬜ Senior Monitoring Features
7. ⬜ Notifications System
8. ⬜ Admin Panel

---

## Support & Documentation

- **Backend README:** `server/README.md`
- **MongoDB Docs:** https://docs.mongodb.com/
- **Express Docs:** https://expressjs.com/
- **React Docs:** https://react.dev/
- **JWT Docs:** https://jwt.io/

---

Happy coding! 🎉
