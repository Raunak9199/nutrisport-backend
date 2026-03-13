import catchAsync from '../../utils/catchAsync.js';
import * as cartService from './cart.service.js';

export const getCart = catchAsync(async (req, res, next) => {
  const cart = await cartService.getCart(req.user.id);
  res.status(200).json({ status: 'success', results: cart.length, data: { cart } });
});

export const addToCart = catchAsync(async (req, res, next) => {
  const { productId, quantity } = req.body;
  const cart = await cartService.addToCart(req.user.id, productId, quantity);
  res.status(200).json({ status: 'success', message: 'Product added to cart', data: { cart } });
});

export const updateCart = catchAsync(async (req, res, next) => {
  const { productId, quantity } = req.body;
  const cart = await cartService.updateCartItem(req.user.id, productId, quantity);
  res.status(200).json({ status: 'success', message: 'Cart updated', data: { cart } });
});

export const removeFromCart = catchAsync(async (req, res, next) => {
  const cart = await cartService.removeFromCart(req.user.id, req.params.productId);
  res.status(200).json({ status: 'success', message: 'Product removed from cart', data: { cart } });
});
