import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Product title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required']
  },
  thumbnail: {
    type: String,
    default: 'default.jpg'
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: ['Protein', 'Creatine', 'Pre-Workout', 'Gainers', 'Accessories']
  },
  flavors: [{ type: String, trim: true }],
  weight: { type: Number },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0
  },
  isPopular: { type: Boolean, default: false },
  isDiscounted: { type: Boolean, default: false },
  isNewProduct: { type: Boolean, default: true }
}, {
  timestamps: true,
  toJSON: {
    transform: function (doc, ret) {
      ret.id = ret._id;
      if (ret.createdAt) ret.createdAt = ret.createdAt.getTime();
      ret.isNew = ret.isNewProduct;
      delete ret.isNewProduct;
      delete ret._id;
      delete ret.__v;
      delete ret.updatedAt;
    }
  }
});

const Product = mongoose.model('Product', productSchema);
export default Product;
