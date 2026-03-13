import catchAsync from '../../utils/catchAsync.js';
import * as productService from './product.service.js';

export const createProduct = catchAsync(async (req, res, next) => {
  const body = { ...req.body };
  if (req.file) body.thumbnail = req.file.filename;
  if (req.body.flavors && typeof req.body.flavors === 'string') {
    body.flavors = JSON.parse(req.body.flavors);
  }
  const product = await productService.createProduct(body);
  res.status(201).json({ status: 'success', data: { product } });
});

export const updateProduct = catchAsync(async (req, res, next) => {
  const body = { ...req.body };
  if (req.file) body.thumbnail = req.file.filename;
  if (req.body.flavors && typeof req.body.flavors === 'string') {
    body.flavors = JSON.parse(req.body.flavors);
  }
  const product = await productService.updateProduct(req.params.id, body);
  res.status(200).json({ status: 'success', data: { product } });
});

export const deleteProduct = catchAsync(async (req, res, next) => {
  await productService.deleteProduct(req.params.id);
  res.status(204).json({ status: 'success', data: null });
});

export const getAllProducts = catchAsync(async (req, res, next) => {
  const result = await productService.getAllProducts(req.query);
  res.status(200).json({
    status: 'success',
    results: result.products.length,
    total: result.total,
    data: { products: result.products }
  });
});

export const getProductsByCategory = catchAsync(async (req, res, next) => {
  const result = await productService.getProductsByCategory(req.params.category, req.query);
  res.status(200).json({
    status: 'success',
    results: result.products.length,
    total: result.total,
    data: { products: result.products }
  });
});

export const getPopularProducts = catchAsync(async (req, res, next) => {
  const products = await productService.getPopularProducts(req.query);
  res.status(200).json({ status: 'success', results: products.length, data: { products } });
});

export const getDiscountedProducts = catchAsync(async (req, res, next) => {
  const products = await productService.getDiscountedProducts(req.query);
  res.status(200).json({ status: 'success', results: products.length, data: { products } });
});

export const getNewProducts = catchAsync(async (req, res, next) => {
  const products = await productService.getNewProducts(req.query);
  res.status(200).json({ status: 'success', results: products.length, data: { products } });
});

export const getProduct = catchAsync(async (req, res, next) => {
  const product = await productService.getProductById(req.params.id);
  res.status(200).json({ status: 'success', data: { product } });
});
