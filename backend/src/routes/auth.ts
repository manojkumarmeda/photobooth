import express from 'express';
import {
  login,
  refresh,
  logout,
  register,
} from '../controllers/authController';

const router = express.Router();

router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.post('/register', register);

export default router;
