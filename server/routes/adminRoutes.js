import express from 'express';
import {
  getAdminAnalytics,
  getAllUsers,
  deleteUser,
} from '../controllers/adminController.js';
import { protect } from '../middlewares/auth.js';
import { adminOnly } from '../middlewares/adminOnly.js';

const router = express.Router();

router.use(protect);
router.use(adminOnly);

router.get('/analytics', getAdminAnalytics);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

export default router;
