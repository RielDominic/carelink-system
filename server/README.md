# CareLink Backend - Login System

## Overview
This is a complete authentication system for the CareLink application with JWT-based login and registration.

## Features
- ✅ User registration with email validation
- ✅ Secure password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Role-based access control (caregiver, senior, admin)
- ✅ Protected routes middleware
- ✅ MongoDB database integration

## Setup Instructions

### 1. Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm

### 2. Installation

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
MONGODB_URI=mongodb://localhost:27017/carelink
NODE_ENV=development
```

**Important**: Change the `JWT_SECRET` to a strong, random string in production!

### 4. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Make sure MongoDB is running locally
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create an account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env` file

### 5. Start the Server

```bash
npm start
```

The server will run on `http://localhost:5000` and automatically open in your browser.

## API Endpoints

### Authentication Routes

#### 1. **Register User**
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "caregiver"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "caregiver"
  }
}
```

#### 2. **Login User**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "caregiver"
  }
}
```

#### 3. **Get Current User** (Protected)
```
GET /api/auth/me
Authorization: Bearer <your_jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "caregiver",
    "isActive": true,
    "createdAt": "2025-11-11T10:00:00Z"
  }
}
```

#### 4. **Logout User** (Protected)
```
GET /api/auth/logout
Authorization: Bearer <your_jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## File Structure

```
server/
├── config/
│   └── database.js          # MongoDB connection setup
├── controllers/
│   └── authController.js    # Authentication logic
├── middleware/
│   └── auth.js              # JWT verification middleware
├── models/
│   └── User.js              # User schema and methods
├── routes/
│   └── auth.js              # Auth route definitions
├── .env                     # Environment variables
├── server.js                # Main server entry point
└── package.json
```

## Testing the API

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@example.com",
    "password":"password123",
    "confirmPassword":"password123",
    "role":"caregiver"
  }'
```

### Using Postman

1. Import the routes into Postman
2. Set the URL to `http://localhost:5000`
3. Use the endpoints listed above

## Error Handling

Common error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide an email and password"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Your account has been deactivated"
}
```

## Frontend Integration

The frontend (React) will:

1. **Send login request** to `/api/auth/login`
2. **Receive JWT token** and store in localStorage
3. **Send token** in Authorization header for protected requests:
   ```javascript
   axios.get('/api/auth/me', {
     headers: {
       'Authorization': `Bearer ${token}`
     }
   })
   ```

## Security Best Practices

- ✅ Passwords are hashed with bcryptjs (10 salt rounds)
- ✅ JWT tokens are generated securely
- ✅ Passwords are never returned in responses
- ✅ Protected routes verify JWT before granting access
- ⚠️ Always use HTTPS in production
- ⚠️ Never commit `.env` file with real secrets
- ⚠️ Use environment variables for all sensitive data

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- If using MongoDB Atlas, ensure IP is whitelisted

### JWT Token Errors
- Ensure token is passed correctly in Authorization header
- Check that token hasn't expired
- Verify `JWT_SECRET` matches between login and verification

### CORS Errors
- Check that frontend URL is allowed in CORS configuration
- Update CORS settings in `server.js` if needed

## Next Steps

1. Add password reset functionality
2. Implement role-based access control (RBAC)
3. Add email verification
4. Implement refresh tokens
5. Add rate limiting
6. Add audit logging
