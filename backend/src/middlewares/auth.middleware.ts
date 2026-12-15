import type { RequestHandler } from 'express';
import { requiredEnv } from '../config/env';
import jwt from 'jsonwebtoken';
import blackListTokenModel from '../models/backlist.model';

const authenticate: RequestHandler = async (req, res, next) => {
  const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  // Check if the token is in the blacklist
  const isBlacklisted = await blackListTokenModel.findOne({ token });
  if (isBlacklisted) {
    return res.status(401).json({ message: 'Token is invalid.' });
  }

  try {
    const decoded = jwt.verify(token, requiredEnv('JWT_SECRET'));
    if (typeof decoded === 'string' || typeof decoded.id !== 'string') {
      return res.status(401).json({ message: 'Invalid token.' });
    }
    res.locals.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token.' });
  }
};

export { authenticate };