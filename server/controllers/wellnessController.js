import WellnessLog from '../models/WellnessLog.js';
import { getWellnessStats, calculateWellnessScore } from '../services/analyticsService.js';

// @desc    Get wellness logs (optional limit)
// @route   GET /api/wellness
// @access  Private
export const getWellnessLogs = async (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit) : 30;

  try {
    const logs = await WellnessLog.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(limit);
    
    // Reverse logs to chronological order for charts
    res.json({ success: true, data: logs.reverse() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get aggregated analytics & charts stats
// @route   GET /api/wellness/analytics
// @access  Private
export const getAnalyticsStats = async (req, res) => {
  const days = req.query.days ? parseInt(req.query.days) : 7;

  try {
    const stats = await getWellnessStats(req.user._id, days);
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add new daily wellness log
// @route   POST /api/wellness
// @access  Private
export const createWellnessLog = async (req, res) => {
  const { sleepHours, waterIntake, exerciseMinutes, mood, date } = req.body;

  try {
    const parsedDate = date ? new Date(date) : new Date();
    // Normalize date to prevent duplicate logs on the exact same date
    const startOfDay = new Date(parsedDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(parsedDate.setHours(23, 59, 59, 999));

    // Check if log already exists for this date
    let existingLog = await WellnessLog.findOne({
      userId: req.user._id,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    const score = calculateWellnessScore(
      Number(sleepHours),
      Number(waterIntake),
      Number(exerciseMinutes),
      mood
    );

    if (existingLog) {
      // Update existing
      existingLog.sleepHours = Number(sleepHours);
      existingLog.waterIntake = Number(waterIntake);
      existingLog.exerciseMinutes = Number(exerciseMinutes);
      existingLog.mood = mood;
      existingLog.wellnessScore = score;
      await existingLog.save();
      return res.json({ success: true, message: 'Log updated successfully', data: existingLog });
    }

    // Create new log
    const log = await WellnessLog.create({
      userId: req.user._id,
      date: startOfDay,
      sleepHours: Number(sleepHours),
      waterIntake: Number(waterIntake),
      exerciseMinutes: Number(exerciseMinutes),
      mood,
      wellnessScore: score,
    });

    res.status(201).json({ success: true, message: 'Log created successfully', data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete wellness log by ID
// @route   DELETE /api/wellness/:id
// @access  Private
export const deleteWellnessLog = async (req, res) => {
  try {
    const log = await WellnessLog.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Log not found' });
    }

    res.json({ success: true, message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
