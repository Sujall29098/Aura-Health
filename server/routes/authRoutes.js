import express from 'express';
import { body } from 'express-validator';
import {
  registerUser,
  loginUser,
  forgotPassword,
  getUserProfile,
  updateUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validate.js';
import { authLimiter } from '../middlewares/rateLimiter.js';

const router = express.Router();

router.post(
  '/register',
  authLimiter,
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  registerUser
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  loginUser
);

router.post(
  '/forgot-password',
  [body('email').isEmail().withMessage('Please include a valid email')],
  validateRequest,
  forgotPassword
);

router.route('/profile')
  .get(protect, getUserProfile)
  .put(
    protect,
    [
      body('name').optional().notEmpty().withMessage('Name cannot be empty'),
      body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    validateRequest,
    updateUserProfile
  );

export default router;
