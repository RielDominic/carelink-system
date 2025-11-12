import Senior from '../models/Senior.js';

// Get all seniors
export const getAllSeniors = async (req, res) => {
  try {
    const seniors = await Senior.findAll({
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: seniors.length,
      data: seniors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single senior by ID
export const getSeniorById = async (req, res) => {
  try {
    const { id } = req.params;
    const senior = await Senior.findByPk(id);

    if (!senior) {
      return res.status(404).json({
        success: false,
        message: 'Senior not found',
      });
    }

    res.status(200).json({
      success: true,
      data: senior,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create new senior
export const createSenior = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      age,
      roomNumber,
      medicalConditions,
      medications,
      allergies,
      healthStatus,
      emergencyContact,
      emergencyPhone,
      assignedCaregiver,
      notes,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !age || !roomNumber) {
      return res.status(400).json({
        success: false,
        message: 'Please provide first name, last name, age, and room number',
      });
    }

    const senior = await Senior.create({
      firstName,
      lastName,
      age,
      roomNumber,
      medicalConditions,
      medications,
      allergies,
      healthStatus: healthStatus || 'All Good',
      emergencyContact,
      emergencyPhone,
      assignedCaregiver,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Senior created successfully',
      data: senior,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update senior
export const updateSenior = async (req, res) => {
  try {
    const { id } = req.params;
    const senior = await Senior.findByPk(id);

    if (!senior) {
      return res.status(404).json({
        success: false,
        message: 'Senior not found',
      });
    }

    await senior.update(req.body);

    res.status(200).json({
      success: true,
      message: 'Senior updated successfully',
      data: senior,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete senior
export const deleteSenior = async (req, res) => {
  try {
    const { id } = req.params;
    const senior = await Senior.findByPk(id);

    if (!senior) {
      return res.status(404).json({
        success: false,
        message: 'Senior not found',
      });
    }

    await senior.destroy();

    res.status(200).json({
      success: true,
      message: 'Senior deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get seniors by health status
export const getSeniorsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const validStatuses = ['All Good', 'Needs Attention', 'Urgent'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid health status',
      });
    }

    const seniors = await Senior.findAll({
      where: { healthStatus: status },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: seniors.length,
      data: seniors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get dashboard stats
export const getSeniorStats = async (req, res) => {
  try {
    const total = await Senior.count();
    const allGood = await Senior.count({ where: { healthStatus: 'All Good' } });
    const needsAttention = await Senior.count({ where: { healthStatus: 'Needs Attention' } });
    const urgent = await Senior.count({ where: { healthStatus: 'Urgent' } });

    res.status(200).json({
      success: true,
      data: {
        total,
        allGood,
        needsAttention,
        urgent,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
