import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Caregiver = sequelize.define('Caregiver', {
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
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  shiftTime: {
    type: DataTypes.ENUM('Morning (6AM - 2PM)', 'Afternoon (2PM - 10PM)', 'Night (10PM - 6AM)'),
    allowNull: false,
    defaultValue: 'Morning (6AM - 2PM)',
  },
  status: {
    type: DataTypes.ENUM('On Duty', 'On Break', 'Off Duty'),
    allowNull: false,
    defaultValue: 'Off Duty',
  },
  seniorsAssigned: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  joinDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  certification: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  qualifications: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
  tableName: 'caregivers',
});

export default Caregiver;
