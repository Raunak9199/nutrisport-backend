import catchAsync from '../../utils/catchAsync.js';
import * as orderService from './order.service.js';

export const createOrder = catchAsync(async (req, res, next) => {
  const order = await orderService.createOrder(req.user.id);
  res.status(201).json({ status: 'success', message: 'Order placed successfully!', data: { order } });
});

export const getMyOrders = catchAsync(async (req, res, next) => {
  const orders = await orderService.getMyOrders(req.user.id);
  res.status(200).json({ status: 'success', results: orders.length, data: { orders } });
});

export const updateOrderStatus = catchAsync(async (req, res, next) => {
  console.log("BODY:", req.body);
  console.log("STATUS:", req.body.status);

  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);

  res.status(200).json({
    status: 'success',
    message: 'Order status updated',
    data: { order }
  });
});
