import express from 'express';
import { body } from 'express-validator';
import {
  getWellnessLogs,
  getAnalyticsStats,
  createWellnessLog,
  deleteWellnessLog,
} from '../controllers/wellnessController.js';
import { protect } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validate.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getWellnessLogs)
  .post(
    [
      body('sleepHours').isFloat({ min: 0, max: 24 }).withMessage('Sleep hours must be between 0 and 24'),
      body('waterIntake').isInt({ min: 0 }).withMessage('Water intake must be a positive integer'),
      body('exerciseMinutes').isInt({ min: 0 }).withMessage('Exercise minutes must be a positive integer'),
      body('mood').isIn(['Excellent', 'Good', 'Neutral', 'Bad', 'Terrible']).withMessage('Invalid mood selection'),
    ],
    validateRequest,
    createWellnessLog
  );

router.get('/analytics', getAnalyticsStats);
router.delete('/:id', deleteWellnessLog);

export default router;
