import express from 'express';
import {
  generateReport,
  getReports,
  deleteReport,
} from '../controllers/reportController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getReports)
  .post(generateReport);

router.delete('/:id', deleteReport);

export default router;
