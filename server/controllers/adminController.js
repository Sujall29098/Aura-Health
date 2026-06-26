import User from '../models/User.js';
import SymptomLog from '../models/SymptomLog.js';
import WellnessLog from '../models/WellnessLog.js';
import Report from '../models/Report.js';

// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    const totalAIRequests = await SymptomLog.countDocuments({});
    const totalReports = await Report.countDocuments({});
    const totalLogs = await WellnessLog.countDocuments({});

    // Activity trend: last 7 days
    const activityTrend = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);

      const start = new Date(d);
      const end = new Date(d);
      end.setHours(23, 59, 59, 999);

      const count = await WellnessLog.countDocuments({ date: { $gte: start, $lte: end } });
      const aiCount = await SymptomLog.countDocuments({ createdAt: { $gte: start, $lte: end } });

      activityTrend.push({
        date: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        wellnessLogs: count,
        aiScans: aiCount,
      });
    }

    res.json({
      success: true,
      data: {
        stats: {
          users: totalUsers,
          admins: totalAdmins,
          aiRequests: totalAIRequests,
          reports: totalReports,
          logs: totalLogs,
        },
        activityTrend,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    List all platform users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete an Admin account' });
    }

    await User.findByIdAndDelete(req.params.id);
    // Cleanup records
    await SymptomLog.deleteMany({ userId: req.params.id });
    await WellnessLog.deleteMany({ userId: req.params.id });
    await Report.deleteMany({ userId: req.params.id });

    res.json({ success: true, message: 'User and all associated data deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
