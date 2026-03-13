import User from '../user/user.model.js';
import Product from '../product/product.model.js';
import AppError from '../../utils/appError.js';

export const getCart = async userId => {
  const user = await User.findById(userId).populate('cart.productId', 'title price thumbnail category');
  if (!user) throw new AppError('User not found', 404);
  return user.cart;
};

export const addToCart = async (userId, productId, quantity = 1) => {
  const product = await Product.findById(productId);
  if (!product) throw new AppError('No product found with that ID', 404);

  const user = await User.findById(userId);
  const existingItem = user.cart.find(item => item.productId.toString() === productId.toString());

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    user.cart.push({ productId, quantity });
  }

  await user.save();
  const updatedUser = await User.findById(userId).populate('cart.productId', 'title price thumbnail category');
  return updatedUser.cart;
};

export const updateCartItem = async (userId, productId, quantity) => {
  if (quantity < 1) throw new AppError('Quantity must be at least 1', 400);

  const user = await User.findById(userId);
  const item = user.cart.find(item => item.productId.toString() === productId.toString());

  if (!item) throw new AppError('Product not found in cart', 404);

  item.quantity = quantity;
  await user.save();

  const updatedUser = await User.findById(userId).populate('cart.productId', 'title price thumbnail category');
  return updatedUser.cart;
};

export const removeFromCart = async (userId, productId) => {
  const user = await User.findById(userId);
  const index = user.cart.findIndex(item => item.productId.toString() === productId.toString());

  if (index === -1) throw new AppError('Product not found in cart', 404);

  user.cart.splice(index, 1);
  await user.save();

  const updatedUser = await User.findById(userId).populate('cart.productId', 'title price thumbnail category');
  return updatedUser.cart;
};
