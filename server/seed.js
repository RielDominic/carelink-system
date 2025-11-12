// This script creates sample users and seniors for testing
// Run: node seed.js

import dotenv from 'dotenv';
import { connectDB, sequelize } from './config/database.js';
import User from './models/User.js';
import Senior from './models/Senior.js';
import Caregiver from './models/Caregiver.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Database connected and synced\n');

    // Clear existing data - must clear seniors first due to potential foreign keys
    await Senior.destroy({ where: {} });
    await User.destroy({ where: {} });
    await Caregiver.destroy({ where: {} });
    console.log('Cleared existing users, seniors, and caregivers\n');

    // Create sample users
    const usersData = [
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

    // Create users one by one so hooks run
    const createdUsers = [];
    for (const userData of usersData) {
      const user = await User.create(userData);
      createdUsers.push(user);
    }

    console.log(`✅ Created ${createdUsers.length} sample users:\n`);
    createdUsers.forEach((user) => {
      console.log(`  Email: ${user.email}`);
      console.log(`  Password: password123`);
      console.log(`  Role: ${user.role}`);
    });

    // Create sample seniors
    const seniorsData = [
      {
        firstName: 'Robert',
        lastName: 'Wilson',
        age: 78,
        roomNumber: '204',
        medicalConditions: 'Hypertension, Arthritis',
        medications: 'Lisinopril 10mg daily',
        allergies: 'Penicillin',
        healthStatus: 'All Good',
        emergencyContact: 'Sarah Wilson',
        emergencyPhone: '555-0101',
        notes: 'Requires assistance with mobility',
      },
      {
        firstName: 'Margaret',
        lastName: 'Davis',
        age: 82,
        roomNumber: '301',
        medicalConditions: 'Diabetes Type 2',
        medications: 'Metformin 500mg twice daily',
        allergies: 'Shellfish',
        healthStatus: 'Needs Attention',
        emergencyContact: 'John Davis',
        emergencyPhone: '555-0102',
        notes: 'Monitor blood glucose levels',
      },
      {
        firstName: 'James',
        lastName: 'Miller',
        age: 75,
        roomNumber: '156',
        medicalConditions: 'COPD, Atrial Fibrillation',
        medications: 'Warfarin 5mg daily, Albuterol inhaler',
        allergies: 'Sulfa drugs',
        healthStatus: 'All Good',
        emergencyContact: 'Elizabeth Miller',
        emergencyPhone: '555-0103',
        notes: 'Monitor oxygen saturation regularly',
      },
      {
        firstName: 'Dorothy',
        lastName: 'Anderson',
        age: 80,
        roomNumber: '212',
        medicalConditions: 'Osteoporosis, Insomnia',
        medications: 'Alendronate weekly, Melatonin',
        allergies: 'NSAIDs',
        healthStatus: 'Urgent',
        emergencyContact: 'Michael Anderson',
        emergencyPhone: '555-0104',
        notes: 'Recent fall risk assessment needed',
      },
      {
        firstName: 'William',
        lastName: 'Thompson',
        age: 77,
        roomNumber: '189',
        medicalConditions: 'Alzheimers Disease Stage 2',
        medications: 'Donepezil 10mg daily',
        allergies: 'None documented',
        healthStatus: 'All Good',
        emergencyContact: 'Lisa Thompson',
        emergencyPhone: '555-0105',
        notes: 'Requires 24/7 supervision',
      },
      {
        firstName: 'Helen',
        lastName: 'Martinez',
        age: 81,
        roomNumber: '223',
        medicalConditions: 'Heart Failure, Edema',
        medications: 'Furosemide 40mg daily, Enalapril',
        allergies: 'ACE inhibitors (use with caution)',
        healthStatus: 'All Good',
        emergencyContact: 'Carlos Martinez',
        emergencyPhone: '555-0106',
        notes: 'Daily weight monitoring required',
      },
    ];

    const createdSeniors = [];
    for (const seniorData of seniorsData) {
      const senior = await Senior.create(seniorData);
      createdSeniors.push(senior);
    }

    console.log(`\n✅ Created ${createdSeniors.length} sample seniors:\n`);
    createdSeniors.forEach((senior) => {
      console.log(`  ${senior.firstName} ${senior.lastName}`);
      console.log(`  Age: ${senior.age}, Room: ${senior.roomNumber}, Status: ${senior.healthStatus}`);
    });

    // Create sample caregivers
    const caregiversData = [
      {
        firstName: 'Caregiver',
        lastName: '1',
        email: 'caregiver1@carelink.com',
        phone: '(555) 123-4567',
        shiftTime: 'Morning (6AM - 2PM)',
        status: 'On Duty',
        seniorsAssigned: 12,
        joinDate: '2023-01-15',
        certification: 'CNA',
        qualifications: 'CPR Certified, First Aid Training',
      },
      {
        firstName: 'Caregiver',
        lastName: '2',
        email: 'caregiver2@carelink.com',
        phone: '(555) 234-5678',
        shiftTime: 'Morning (6AM - 2PM)',
        status: 'On Duty',
        seniorsAssigned: 10,
        joinDate: '2023-03-20',
        certification: 'RN',
        qualifications: 'BSN, 5 years experience',
      },
      {
        firstName: 'Caregiver',
        lastName: '3',
        email: 'caregiver3@carelink.com',
        phone: '(555) 345-6789',
        shiftTime: 'Afternoon (2PM - 10PM)',
        status: 'On Break',
        seniorsAssigned: 9,
        joinDate: '2023-05-10',
        certification: 'CNA',
        qualifications: 'Dementia Care Specialist',
      },
      {
        firstName: 'Caregiver',
        lastName: '4',
        email: 'caregiver4@carelink.com',
        phone: '(555) 456-7890',
        shiftTime: 'Afternoon (2PM - 10PM)',
        status: 'On Duty',
        seniorsAssigned: 11,
        joinDate: '2023-02-28',
        certification: 'LPN',
        qualifications: 'Specialized in cardiac care',
      },
      {
        firstName: 'Caregiver',
        lastName: '5',
        email: 'caregiver5@carelink.com',
        phone: '(555) 567-8901',
        shiftTime: 'Night (10PM - 6AM)',
        status: 'Off Duty',
        seniorsAssigned: 6,
        joinDate: '2023-04-05',
        certification: 'CNA',
        qualifications: 'Emergency Response Trained',
      },
    ];

    const createdCaregivers = [];
    for (const caregiverData of caregiversData) {
      const caregiver = await Caregiver.create(caregiverData);
      createdCaregivers.push(caregiver);
    }

    console.log(`\n✅ Created ${createdCaregivers.length} sample caregivers:\n`);
    createdCaregivers.forEach((caregiver) => {
      console.log(`  ${caregiver.firstName} ${caregiver.lastName}`);
      console.log(`  Email: ${caregiver.email}, Status: ${caregiver.status}, Shift: ${caregiver.shiftTime}`);
    });

    console.log('\n✅ Database seeding completed successfully!\n');

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

seedDatabase();
