import SymptomLog from '../models/SymptomLog.js';
import { analyzeSymptoms } from '../services/aiService.js';

// @desc    Analyze user symptoms using AI
// @route   POST /api/symptoms
// @access  Private
export const submitSymptoms = async (req, res) => {
  const { symptomInput, duration, age, generalConditions } = req.body;

  try {
    // Generate AI response
    const aiResponse = await analyzeSymptoms({
      symptomInput,
      duration,
      age: Number(age),
      generalConditions: generalConditions || 'None',
    });

    // Save to database
    const log = await SymptomLog.create({
      userId: req.user._id,
      symptomInput,
      duration,
      age: Number(age),
      generalConditions: generalConditions || 'None',
      aiResponse,
    });

    res.status(201).json({ success: true, data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user symptom history
// @route   GET /api/symptoms
// @access  Private
export const getSymptomHistory = async (req, res) => {
  try {
    const logs = await SymptomLog.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a symptom log
// @route   DELETE /api/symptoms/:id
// @access  Private
export const deleteSymptomLog = async (req, res) => {
  try {
    const log = await SymptomLog.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Symptom record not found' });
    }

    res.json({ success: true, message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
