// This script creates sample users for testing
// Run: node seed.js

import dotenv from 'dotenv';
import connectDB from './config/database.js';
import User from './models/User.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();
    
    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create sample users
    const users = [
      {
        firstName: 'John',
        lastName: 'Caregiver',
        email: 'caregiver@example.com',
        password: 'password123',
        role: 'caregiver',
        phone: '555-0001',
      },
      {
        firstName: 'Jane',
        lastName: 'Senior',
        email: 'senior@example.com',
        password: 'password123',
        role: 'senior',
        phone: '555-0002',
      },
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
        phone: '555-0003',
      },
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`\n✅ Created ${createdUsers.length} sample users:\n`);

    createdUsers.forEach((user) => {
      console.log(`Email: ${user.email}`);
      console.log(`Password: password123`);
      console.log(`Role: ${user.role}`);
      console.log('---');
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedUsers();
