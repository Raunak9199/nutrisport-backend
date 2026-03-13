import Order from './order.model.js';
import User from '../user/user.model.js';
import AppError from '../../utils/appError.js';

export const createOrder = async userId => {
  const user = await User.findById(userId).populate('cart.productId');
  if (!user) throw new AppError('User not found', 404);
  if (!user.cart || user.cart.length === 0) {
    throw new AppError('Your cart is empty. Please add items before placing an order.', 400);
  }

  const orderProducts = [];
  let totalPrice = 0;

  for (const item of user.cart) {
    const product = item.productId;
    if (!product) continue;

    const lineTotal = product.price * item.quantity;
    totalPrice += lineTotal;
    orderProducts.push({ productId: product._id, quantity: item.quantity, price: product.price });
  }

  const order = await Order.create({ userId, products: orderProducts, totalPrice });

  user.cart = [];
  await user.save();

  return order;
};

export const getMyOrders = async userId => {
  return await Order.find({ userId })
    .populate('products.productId', 'title thumbnail price')
    .sort({ createdAt: -1 });
};
