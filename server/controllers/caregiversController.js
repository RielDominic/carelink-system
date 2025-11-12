import Caregiver from '../models/Caregiver.js';

// Get all caregivers
const getAllCaregivers = async (req, res) => {
  try {
    const caregivers = await Caregiver.findAll({
      order: [['createdAt', 'DESC']],
    });
    res.json(caregivers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching caregivers', error: error.message });
  }
};

// Get caregiver by ID
const getCaregiverById = async (req, res) => {
  try {
    const { id } = req.params;
    const caregiver = await Caregiver.findByPk(id);

    if (!caregiver) {
      return res.status(404).json({ message: 'Caregiver not found' });
    }

    res.json(caregiver);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching caregiver', error: error.message });
  }
};

// Create new caregiver
const createCaregiver = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, shiftTime, seniorsAssigned, joinDate, certification, qualifications } = req.body;

    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const caregiver = await Caregiver.create({
      firstName,
      lastName,
      email,
      phone,
      shiftTime: shiftTime || 'Morning (6AM - 2PM)',
      seniorsAssigned: seniorsAssigned || 0,
      joinDate: joinDate || new Date(),
      certification,
      qualifications,
      status: 'Off Duty',
    });

    res.status(201).json({ message: 'Caregiver created successfully', caregiver });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ message: 'Error creating caregiver', error: error.message });
  }
};

// Update caregiver
const updateCaregiver = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const caregiver = await Caregiver.findByPk(id);

    if (!caregiver) {
      return res.status(404).json({ message: 'Caregiver not found' });
    }

    await caregiver.update(updates);
    res.json({ message: 'Caregiver updated successfully', caregiver });
  } catch (error) {
    res.status(500).json({ message: 'Error updating caregiver', error: error.message });
  }
};

// Delete caregiver
const deleteCaregiver = async (req, res) => {
  try {
    const { id } = req.params;

    const caregiver = await Caregiver.findByPk(id);

    if (!caregiver) {
      return res.status(404).json({ message: 'Caregiver not found' });
    }

    await caregiver.destroy();
    res.json({ message: 'Caregiver deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting caregiver', error: error.message });
  }
};

// Get caregivers by status
const getCaregiversByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const caregivers = await Caregiver.findAll({
      where: { status },
      order: [['createdAt', 'DESC']],
    });
    res.json(caregivers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching caregivers', error: error.message });
  }
};

// Get caregiver stats
const getCaregiverStats = async (req, res) => {
  try {
    const total = await Caregiver.count();
    const onDuty = await Caregiver.count({ where: { status: 'On Duty' } });
    const onBreak = await Caregiver.count({ where: { status: 'On Break' } });
    const offDuty = await Caregiver.count({ where: { status: 'Off Duty' } });

    res.json({ total, onDuty, onBreak, offDuty });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

export {
  getAllCaregivers,
  getCaregiverById,
  createCaregiver,
  updateCaregiver,
  deleteCaregiver,
  getCaregiversByStatus,
  getCaregiverStats,
};
