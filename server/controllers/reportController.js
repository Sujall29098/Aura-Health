import Report from '../models/Report.js';
import WellnessLog from '../models/WellnessLog.js';
import { generateHealthSummary } from '../services/aiService.js';

// @desc    Generate a new AI Health Summary Report
// @route   POST /api/reports
// @access  Private
export const generateReport = async (req, res) => {
  try {
    // Retrieve last 14 days of wellness logs
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 14);

    const logs = await WellnessLog.find({
      userId: req.user._id,
      date: { $gte: startDate },
    }).sort({ date: 1 });

    if (logs.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient data. Please add at least one wellness log entry to generate a health summary.',
      });
    }

    // Call AI service to generate report
    const summary = await generateHealthSummary(logs);

    // Save report to database
    const report = await Report.create({
      userId: req.user._id,
      summary,
      logsAnalyzed: logs.length,
    });

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all user reports
// @route   GET /api/reports
// @access  Private
export const getReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: reports });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a report
// @route   DELETE /api/reports/:id
// @access  Private
export const deleteReport = async (req, res) => {
  try {
    const report = await Report.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }

    res.json({ success: true, message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
