import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Senior = sequelize.define('Senior', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  roomNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  medicalConditions: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  medications: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  allergies: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  healthStatus: {
    type: DataTypes.ENUM('All Good', 'Needs Attention', 'Urgent'),
    defaultValue: 'All Good',
    allowNull: false,
  },
  emergencyContact: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  emergencyPhone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  assignedCaregiver: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  lastUpdated: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
  tableName: 'seniors',
});

export default Senior;
