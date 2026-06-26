import express from 'express';
import { body } from 'express-validator';
import {
  submitSymptoms,
  getSymptomHistory,
  deleteSymptomLog,
} from '../controllers/symptomController.js';
import { protect } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validate.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getSymptomHistory)
  .post(
    [
      body('symptomInput').notEmpty().withMessage('Symptom description is required'),
      body('duration').notEmpty().withMessage('Duration is required'),
      body('age').isInt({ min: 1, max: 120 }).withMessage('Age must be a valid number between 1 and 120'),
    ],
    validateRequest,
    submitSymptoms
  );

router.delete('/:id', deleteSymptomLog);

export default router;
