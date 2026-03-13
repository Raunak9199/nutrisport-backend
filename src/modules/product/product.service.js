import Product from './product.model.js';
import AppError from '../../utils/appError.js';

class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  paginate() {
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 10;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

export const createProduct = async productData => {
  return await Product.create(productData);
};

export const updateProduct = async (id, updateData) => {
  const product = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  });
  if (!product) throw new AppError('No product found with that ID', 404);
  return product;
};

export const deleteProduct = async id => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new AppError('No product found with that ID', 404);
  return null;
};

export const getAllProducts = async queryString => {
  const features = new APIFeatures(Product.find(), queryString).paginate();
  const products = await features.query;
  const total = await Product.countDocuments();
  return { products, total };
};

export const getProductsByCategory = async (category, queryString) => {
  const features = new APIFeatures(Product.find({ category }), queryString).paginate();
  const products = await features.query;
  const total = await Product.countDocuments({ category });
  return { products, total };
};

export const getPopularProducts = async queryString => {
  const features = new APIFeatures(Product.find({ isPopular: true }), queryString).paginate();
  return await features.query;
};

export const getDiscountedProducts = async queryString => {
  const features = new APIFeatures(Product.find({ isDiscounted: true }), queryString).paginate();
  return await features.query;
};

export const getNewProducts = async queryString => {
  const features = new APIFeatures(Product.find({ isNewProduct: true }), queryString).paginate();
  return await features.query;
};

export const getProductById = async id => {
  const product = await Product.findById(id);
  if (!product) throw new AppError('No product found with that ID', 404);
  return product;
};
