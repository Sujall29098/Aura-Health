import HealthRecord from '../models/HealthRecord.js';

// @desc    Get user health record profile
// @route   GET /api/health
// @access  Private
export const getHealthRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findOne({ userId: req.user._id });
    if (!record) {
      // Return empty format so frontend doesn't crash, instead offers creation
      return res.json({ success: true, data: null });
    }
    res.json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create or update health record profile
// @route   POST /api/health
// @access  Private
export const saveHealthRecord = async (req, res) => {
  const { height, weight, bloodGroup, allergies, medicalNotes } = req.body;

  try {
    let record = await HealthRecord.findOne({ userId: req.user._id });

    if (record) {
      // Update
      record.height = height ?? record.height;
      record.weight = weight ?? record.weight;
      record.bloodGroup = bloodGroup ?? record.bloodGroup;
      record.allergies = allergies ?? record.allergies;
      record.medicalNotes = medicalNotes ?? record.medicalNotes;
      await record.save();
    } else {
      // Create new
      record = await HealthRecord.create({
        userId: req.user._id,
        height,
        weight,
        bloodGroup,
        allergies,
        medicalNotes,
      });
    }

    res.json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete health record profile
// @route   DELETE /api/health
// @access  Private
export const deleteHealthRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findOneAndDelete({ userId: req.user._id });
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
    res.json({ success: true, message: 'Health record deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
