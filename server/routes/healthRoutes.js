import express from 'express';
import { body } from 'express-validator';
import {
  getHealthRecord,
  saveHealthRecord,
  deleteHealthRecord,
} from '../controllers/healthController.js';
import { protect } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validate.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getHealthRecord)
  .post(
    [
      body('height').isNumeric().withMessage('Height must be a number'),
      body('weight').isNumeric().withMessage('Weight must be a number'),
      body('bloodGroup').notEmpty().withMessage('Blood group is required'),
    ],
    validateRequest,
    saveHealthRecord
  )
  .delete(deleteHealthRecord);

export default router;
