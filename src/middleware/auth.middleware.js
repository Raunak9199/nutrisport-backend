import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import config from '../config/index.js';
import User from '../modules/user/user.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';

export const protect = catchAsync(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in! Please log in to get access.', 401));
  }

  const decoded = await promisify(jwt.verify)(token, config.jwt.secret);

  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(new AppError('The user belonging to this token does no longer exist.', 401));
  }

  req.user = currentUser;
  next();
});

export const restrictToAdmin = (req, res, next) => {
  if (!req.user.isAdmin) {
    return next(new AppError('You do not have permission to perform this action', 403));
  }
  next();
};
