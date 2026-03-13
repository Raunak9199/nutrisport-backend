import catchAsync from '../../utils/catchAsync.js';
import * as authService from './auth.service.js';

export const createAdmin = catchAsync(async (req, res, next) => {
  const adminSecret = req.headers['x-admin-secret'];
  const result = await authService.createAdmin({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    city: req.body.city,
    postalCode: req.body.postalCode,
    address: req.body.address,
    phoneNumber: req.body.phoneNumber
  }, adminSecret);

  res.status(201).json({
    status: 'success',
    token: result.token,
    data: { user: result.user }
  });
});

export const signup = catchAsync(async (req, res, next) => {
  const result = await authService.signup({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    city: req.body.city,
    postalCode: req.body.postalCode,
    address: req.body.address,
    phoneNumber: req.body.phoneNumber
  });

  res.status(201).json({
    status: 'success',
    token: result.token,
    data: { user: result.user }
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);

  res.status(200).json({
    status: 'success',
    token: result.token,
    data: { user: result.user }
  });
});

export const getProfile = catchAsync(async (req, res, next) => {
  const user = await authService.getProfile(req.user.id);

  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

export const updateProfile = catchAsync(async (req, res, next) => {
  const updatedUser = await authService.updateProfile(req.user.id, req.body);

  res.status(200).json({
    status: 'success',
    data: { user: updatedUser }
  });
});
