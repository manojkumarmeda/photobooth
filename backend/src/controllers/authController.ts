import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import {
  generateToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt';
import logger from '../utils/logger';

const prisma = new PrismaClient();

export const login = async (req: Request, res: Response) => {
  try {
    const { operator_id, password, device_id } = req.body;

    if (!operator_id || !password || !device_id) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // Find user by email/operator_id
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: operator_id }, { id: operator_id }],
        isActive: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
    }

    // Generate tokens
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    logger.info(`User logged in: ${user.email} from device: ${device_id}`);

    return res.status(200).json({
      success: true,
      token,
      refresh_token: refreshToken,
      expires_at: Date.now() + 15 * 60 * 1000, // 15 minutes
      operator: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    logger.error('Login error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({
        success: false,
        error: 'Refresh token required',
      });
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(refresh_token);

    // Generate new access token
    const token = generateToken({
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    });

    return res.status(200).json({
      success: true,
      token,
      expires_at: Date.now() + 15 * 60 * 1000,
    });
  } catch (error) {
    logger.error('Token refresh error:', error);
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired refresh token',
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { device_id } = req.body;

    logger.info(`User logged out from device: ${device_id}`);

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    logger.error('Logout error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name, role = 'operator' } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'User already exists',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role,
        isActive: true,
      },
    });

    logger.info(`New user registered: ${user.email}`);

    return res.status(201).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    logger.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};
