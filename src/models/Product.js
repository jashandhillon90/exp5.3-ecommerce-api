import mongoose from 'mongoose';
const { Schema, model } = mongoose;

// 1. Variant Schema (Sub-document for Nested Structure)
const VariantSchema = new Schema({
  sku: { type: String, required: true, unique: true },
  color: { type: String },
  size: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, min: 0 }
});

// 2. Review Schema (Sub-document)
const ReviewSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String }
}, { timestamps: true });

// 3. Main Product Schema
const ProductSchema = new Schema({
  name: { type: String, required: true, index: true }, // Index added for optimization
  description: { type: String },
  category: { type: String, required: true, index: true }, // Index added
  
  // Nested Arrays (Experiment 5.3 Core Requirement)
  variants: [VariantSchema], 
  reviews: [ReviewSchema],
  
  avgRating: { type: Number, default: 0 }
}, { timestamps: true });

// Pre-save hook to calculate average rating (Optional but impressive for Viva)
ProductSchema.pre('save', function(next) {
  if (this.reviews.length > 0) {
    const total = this.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    this.avgRating = total / this.reviews.length;
  }
  next();
});

export default model('Product', ProductSchema);