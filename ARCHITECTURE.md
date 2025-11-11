# 🔐 CareLink Authentication System - Architecture Overview

## 📊 System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER LOGIN FLOW                           │
└─────────────────────────────────────────────────────────────────┘

    Frontend (React)                  Backend (Node.js)            Database (MongoDB)
    ───────────────                   ────────────────              ──────────────────

        ┌──────┐
        │Login │
        │Page  │
        └───┬──┘
            │ 1. Enter email & password
            │
            ├─────────────────────────────────────────────────────┐
            │ POST /api/auth/login                                │
            │ { email, password }                                 │
            │                                                      ├──────────────────┐
            │                                        authController.js              │
            │                                        ├─ Find user by email          │
            │                                        ├─ Compare password hash  ────┼──> Find User
            │                                        ├─ Generate JWT token         │
            │                                        └─ Return token & user data   │
            │<─────────────────────────────────────────────────────┤               │
            │ 200 OK                                               │               │
            │ {                                                   │               │
            │   token: "JWT...",                                  │               │
            │   user: { id, name, role }                          │               │
            │ }                                                   │               │
            │                                                     │               │
            ├─────────────────────────────────────────────────────┘               │
            │ 2. Store token in localStorage                                      │
            │                                                                     │
            ┌────────────────────┐                                               │
            │ localStorage:      │                                               │
            │ - token            │                                               │
            │ - user data        │                                               │
            └────────────────────┘                                               │
            │                                                                     │
            │ 3. Redirect to Dashboard                                            │
            │                                                                     │
            ┌──────────┐                                                          │
            │Dashboard │                                                          │
            └───┬──────┘                                                          │
                │ 4. Fetch user data (with token)                                │
                │                                                                 │
                ├──────────────────────────────────────────────────┐              │
                │ GET /api/auth/me                                 │              │
                │ Authorization: Bearer {token}                    │              │
                │                                                   ├──────────────┼──> Find by ID
                │                                        auth middleware           │
                │                                        ├─ Verify JWT            │
                │                                        ├─ Extract user ID       │
                │                                        ├─ Call getMe controller │
                │<─────────────────────────────────────────────────┤             │
                │ 200 OK                                            │             │
                │ { user: { id, name, email, role, ... } }        │             │
                │                                                  │             │
                └──────────────────────────────────────────────────┘             │
                                                                                  │
                                                                    ┌─────────────┘
                                                                    │
                                                                    └──>  MongoDB
```

---

## 🗂️ Directory Structure with Details

```
carelink-system/
│
├── 📁 client/ (React Frontend - Port 3000)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   │
│   └── 📁 src/
│       ├── App.jsx                    ← Main app with routing
│       ├── main.jsx                   ← Entry point
│       ├── index.css                  ← Global styles
│       │
│       └── 📁 pages/
│           ├── Login.jsx              ← Login form (sends to API)
│           ├── Login.css              ← Login styling
│           ├── Dashboard.jsx          ← Protected dashboard page
│           └── Dashboard.css          ← Dashboard styling
│
├── 📁 server/ (Express Backend - Port 5000)
│   ├── server.js                      ← Main server file
│   ├── seed.js                        ← Create test users
│   ├── .env                           ← Configuration (secrets!)
│   ├── package.json                   ← Dependencies
│   │
│   ├── 📁 config/
│   │   └── database.js                ← MongoDB connection setup
│   │
│   ├── 📁 models/
│   │   └── User.js                    ← User schema & methods
│   │
│   ├── 📁 controllers/
│   │   └── authController.js          ← Login/Register logic
│   │
│   ├── 📁 middleware/
│   │   └── auth.js                    ← JWT verification
│   │
│   └── 📁 routes/
│       └── auth.js                    ← Auth endpoints
│
├── 📁 database/                       ← MongoDB (runs locally or on Atlas)
│
├── .gitignore                         ← Prevent committing secrets
├── QUICKSTART.md                      ← Quick start guide
├── SETUP_SUMMARY.md                   ← What was created
└── server/README.md                   ← Full API documentation
```

---

## 🔄 Authentication Flow Details

### 1. User Registration (Optional)

```javascript
POST /api/auth/register
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  password: "password123",
  confirmPassword: "password123",
  role: "caregiver"
}

↓

authController.register()
├─ Validate all fields
├─ Check passwords match
├─ Check email not already used
├─ Hash password with bcryptjs
├─ Create user in MongoDB
└─ Return token + user data

↓

Response: 201 Created
{
  success: true,
  token: "eyJhbGc...",
  user: { id, firstName, lastName, email, role }
}
```

### 2. User Login

```javascript
POST /api/auth/login
{
  email: "john@example.com",
  password: "password123"
}

↓

authController.login()
├─ Validate email and password provided
├─ Find user by email in MongoDB
├─ Compare entered password with hashed password
├─ Check if account is active
├─ Generate JWT token (valid 7 days)
└─ Return token + user data

↓

Response: 200 OK
{
  success: true,
  token: "eyJhbGc...",
  user: { id, firstName, lastName, email, role }
}

↓ Frontend
├─ Store token in localStorage
├─ Store user data in localStorage
└─ Redirect to /dashboard
```

### 3. Access Protected Routes

```javascript
GET /api/auth/me
Headers: {
  Authorization: "Bearer eyJhbGc..."
}

↓

middleware/auth.js (protect)
├─ Extract token from Authorization header
├─ Verify token signature with JWT_SECRET
├─ Extract user ID from token payload
└─ Attach user to request (req.user)

↓

authController.getMe()
├─ Get user ID from req.user
├─ Fetch user from MongoDB
└─ Return user data

↓

Response: 200 OK
{
  success: true,
  user: { id, firstName, lastName, email, role, createdAt, ... }
}
```

---

## 🔐 Security Layers

### 1. Password Security
```
User enters password
         ↓
Sent via HTTPS (should be in production)
         ↓
Backend receives password
         ↓
Compare with hashed password (bcryptjs)
    ├─ Hash never stored directly
    ├─ 10 salt rounds (very strong)
    └─ Impossible to reverse
         ↓
If match → Continue
If no match → Reject with "Invalid credentials"
```

### 2. Token Security
```
Login successful
         ↓
Generate JWT token with:
├─ User ID (subject)
├─ Expiration (7 days)
└─ Secret key (JWT_SECRET)
         ↓
Token sent to frontend
         ↓
Frontend stores in localStorage
         ↓
Frontend sends token with every protected request
    Authorization: Bearer {token}
         ↓
Backend verifies:
├─ Signature is valid (signed with JWT_SECRET)
├─ Token hasn't expired
└─ Token hasn't been tampered with
         ↓
If valid → Grant access
If invalid → Reject with 401 Unauthorized
```

### 3. Validation Security
```
User data received
         ↓
Validate fields:
├─ Email format (regex validation)
├─ Password length (min 6 chars)
├─ Required fields present
├─ Passwords match (registration)
└─ Email not already used
         ↓
If invalid → Return error with details
If valid → Process request
```

---

## 📊 Database Schema

### User Collection (MongoDB)

```javascript
{
  _id: ObjectId("..."),
  
  // Basic Info
  firstName: String,
  lastName: String,
  email: String (unique, lowercase),
  
  // Auth
  password: String (hashed, never plain text),
  
  // Role & Status
  role: Enum["caregiver", "senior", "admin"],
  isActive: Boolean,
  
  // Contact
  phone: String (optional),
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": ObjectId("65523abc..."),
  "firstName": "John",
  "lastName": "Caregiver",
  "email": "caregiver@example.com",
  "password": "$2a$10$nOUIs5H...", // Hashed!
  "role": "caregiver",
  "phone": "555-1234",
  "isActive": true,
  "createdAt": ISODate("2025-11-11T10:00:00.000Z"),
  "updatedAt": ISODate("2025-11-11T10:00:00.000Z")
}
```

---

## 🚀 Environment Variables Explained

```env
PORT=5000
├─ Server listens on port 5000
└─ Change if port already in use

JWT_SECRET=your_jwt_secret_key_change_this_in_production
├─ Used to sign/verify JWT tokens
├─ Must be unique and strong
├─ MUST change in production!
└─ If compromised, tokens can be forged

JWT_EXPIRE=7d
├─ How long JWT token is valid
├─ After expiration, user must login again
└─ Format: "7d", "24h", "1000" (milliseconds)

MONGODB_URI=mongodb://localhost:27017/carelink
├─ Connection string for MongoDB
├─ Local: mongodb://localhost:27017/carelink
├─ Atlas: mongodb+srv://user:pass@cluster.mongodb.net/carelink
└─ Sensitive - never commit to git!

NODE_ENV=development
├─ Environment mode
├─ development = debug enabled
└─ production = optimized
```

---

## 🧪 Testing Workflow

```
1. Start MongoDB
   ↓
2. Start Backend (npm start)
   ├─ Server runs on :5000
   ├─ Connects to MongoDB
   └─ Ready to receive requests
   ↓
3. Start Frontend (npm run dev)
   ├─ App runs on :3000
   └─ Can make API calls to :5000
   ↓
4. Test Login
   ├─ Open http://localhost:3000
   ├─ Enter test credentials
   ├─ Click Login
   └─ Redirected to dashboard
   ↓
5. Test Protected Route
   ├─ Dashboard fetches user info
   ├─ Uses token from localStorage
   ├─ Displays user details
   └─ Logout clears token
```

---

## 💾 Data Flow Summary

```
User Input (Frontend)
    ↓
React Component (Login.jsx)
    ↓
HTTP Request (axios)
    ↓
Express Server (server.js)
    ↓
Middleware (CORS, JSON parser)
    ↓
Route Handler (auth.js)
    ↓
Controller (authController.js)
    ├─ Validate input
    ├─ Check database (mongoose)
    │   ↓
    │   MongoDB
    ├─ Hash/Compare passwords
    ├─ Generate JWT token
    └─ Send response
    ↓
Frontend Receives Response
    ↓
Store Token & User Data
    ↓
Redirect to Dashboard
    ↓
Display User Information
```

---

## 🎯 Key Components Explained

### Frontend: Login.jsx
- Form with email/password inputs
- Sends POST request to backend
- Handles loading state
- Shows error messages
- Stores token on success
- Redirects to dashboard

### Backend: authController.js
- Validates input
- Queries MongoDB for user
- Compares password hashes
- Generates JWT token
- Returns user data

### Backend: auth.js (Middleware)
- Extracts token from header
- Verifies JWT signature
- Validates expiration
- Extracts user ID
- Protects routes

### Database: User.js (Schema)
- Validates email format
- Requires unique email
- Hashes password on save
- Provides password comparison
- Stores user roles

---

## ✅ Security Checklist

- ✅ Passwords hashed (bcryptjs)
- ✅ JWT tokens (expiring)
- ✅ Protected routes
- ✅ Input validation
- ✅ Email validation
- ✅ Unique emails enforced
- ✅ Roles/permissions ready
- ⚠️ HTTPS needed in production
- ⚠️ Rate limiting needed
- ⚠️ Email verification needed

---

**Diagram Created:** November 11, 2025  
**System:** CareLink - Caregiver-Assisted Senior Monitoring  
**Version:** 1.0.0
