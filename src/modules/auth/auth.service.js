import User from '../user/user.model.js';
import jwt from 'jsonwebtoken';
import config from '../../config/index.js';
import AppError from '../../utils/appError.js';

const signToken = id => {
  return jwt.sign({ id }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn
  });
};

export const signup = async userData => {
  const newUser = await User.create(userData);
  const token = signToken(newUser._id);
  return { user: newUser, token };
};

export const createAdmin = async (userData, adminSecret) => {
  if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
    throw new AppError('Invalid or missing admin secret', 403);
  }
  const newUser = await User.create({ ...userData, isAdmin: true });
  const token = signToken(newUser._id);
  return { user: newUser, token };
};

export const login = async (email, password) => {
  if (!email || !password) {
    throw new AppError('Please provide email and password!', 400);
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.correctPassword(password, user.password))) {
    throw new AppError('Incorrect email or password', 401);
  }

  const token = signToken(user._id);
  return { user, token };
};

export const getProfile = async userId => {
  const user = await User.findById(userId);
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const updateProfile = async (userId, updateData) => {
  if (updateData.password) {
    throw new AppError('This route is not for password updates.', 400);
  }

  const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true
  });

  return updatedUser;
};
