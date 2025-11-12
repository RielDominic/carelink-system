# 🗄️ MySQL Database Setup Guide

## ✅ Conversion Complete!

Your CareLink system has been converted from MongoDB to MySQL with Sequelize ORM.

---

## 📋 MySQL Installation Options

### Option 1: Local MySQL (Windows)

#### 1.1 Download & Install
1. Go to: https://dev.mysql.com/downloads/mysql/
2. Download MySQL Community Server (latest version)
3. Run the installer
4. Choose "Developer Default" setup
5. Configure MySQL Server:
   - Port: 3306 (default)
   - Username: root
   - Password: (leave blank or set your own)

#### 1.2 Start MySQL Service
```powershell
# If installed as service, it should start automatically
# To verify MySQL is running:
net start MySQL80

# Or through Services app
# Open Services (services.msc) and find MySQL80
```

#### 1.3 Verify Installation
```powershell
# Add MySQL to PATH if needed, then:
mysql -u root -p

# Press Enter if no password, else enter your password
# You should see: mysql>
# Type: exit
```

#### 1.4 Create Database
```powershell
mysql -u root -e "CREATE DATABASE IF NOT EXISTS carelink;"
```

---

### Option 2: MySQL via Docker (Recommended)

#### 2.1 Install Docker
- Download from: https://www.docker.com/products/docker-desktop

#### 2.2 Run MySQL Container
```powershell
docker run --name carelink-mysql `
  -e MYSQL_ROOT_PASSWORD="" `
  -e MYSQL_DATABASE=carelink `
  -p 3306:3306 `
  -d mysql:8.0
```

#### 2.3 Verify Connection
```powershell
docker exec carelink-mysql mysql -u root -e "SHOW DATABASES;"
```

---

### Option 3: Free MySQL Cloud (No Installation)

#### 3.1 Use FreeSQLDatabase.com or Similar
1. Go to: https://www.freesqldatabase.com/
2. Sign up and create a free MySQL database
3. Get connection details (host, user, password, database name)
4. Update `.env` file with these details

---

## ⚙️ Configuration

### Update `.env` file:

**For Local MySQL (no password):**
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=carelink
DB_USER=root
DB_PASSWORD=
```

**For Local MySQL (with password):**
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=carelink
DB_USER=root
DB_PASSWORD=your_password_here
```

**For Cloud MySQL:**
```env
DB_HOST=your_host_from_cloud
DB_PORT=3306
DB_NAME=carelink
DB_USER=your_username
DB_PASSWORD=your_password
```

---

## 🚀 Getting Started

### Step 1: Install MySQL
Choose one of the options above (Local, Docker, or Cloud)

### Step 2: Create Database
```powershell
# If using local MySQL:
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS carelink;"
```

### Step 3: Install Dependencies
```powershell
cd server
npm install
```

### Step 4: Seed Test Data
```powershell
node seed.js
```

You should see:
```
Database connected and synced
Cleared existing users

✅ Created 3 sample users:

Email: caregiver@example.com
Password: password123
Role: caregiver
---
...
```

### Step 5: Start Servers
```powershell
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm run dev
```

### Step 6: Test Login
- Open: http://localhost:3000
- Email: admin@example.com
- Password: password123

---

## 🧪 Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:3306"
**Solution:** MySQL is not running
- Start MySQL service (Option 1-1.2 or 2-2)
- Verify with: `mysql -u root -p`

### Error: "Access denied for user 'root'@'localhost'"
**Solution:** Incorrect password in `.env`
- Check if you set a password during MySQL installation
- Update `.env` with correct DB_PASSWORD
- Or reset password (Google: "reset MySQL root password")

### Error: "ER_NO_DB_ERROR: No database selected"
**Solution:** Database doesn't exist
- Create it: `mysql -u root -p -e "CREATE DATABASE carelink;"`

### Error: "PROTOCOL_CONNECTION_LOST"
**Solution:** Connection timeout
- Check if MySQL service is running
- Increase connection timeout in `.env` (add `dialectOptions`)

---

## 📊 Database Schema

Sequelize will automatically create the `users` table with:
- id (Primary Key, Auto Increment)
- firstName (VARCHAR)
- lastName (VARCHAR)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, hashed)
- role (ENUM: caregiver, senior, admin)
- phone (VARCHAR, optional)
- isActive (BOOLEAN, default: true)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)

---

## 🔐 What Changed

| Aspect | Was | Now |
|--------|-----|-----|
| Database | MongoDB | MySQL |
| ORM | Mongoose | Sequelize |
| Connection | MongoDB URI | MySQL Credentials |
| Collections | MongoDB Collections | MySQL Tables |
| Queries | Mongoose Methods | Sequelize Methods |

---

## ✨ Next Steps

1. **Choose MySQL installation option** (Local, Docker, or Cloud)
2. **Update `.env`** with your database credentials
3. **Create database**: `CREATE DATABASE carelink;`
4. **Run**: `node seed.js` to create test users
5. **Start servers** and test login!

---

## 📞 Need Help?

**MySQL Installation Issues:**
- Windows: https://dev.mysql.com/doc/mysql-installation-excerpt/8.0/en/windows-installation.html
- Docker: https://hub.docker.com/_/mysql

**Connection Issues:**
- Check MySQL is running
- Verify `.env` credentials
- Check DB_HOST is correct (localhost for local, IP for remote)

---

## 🎉 You're Ready!

Once MySQL is set up and running, your CareLink system will work perfectly with MySQL!

All your authentication, login, and admin dashboard features will work the same way.

Happy coding! 🚀
