import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    location: { type: String, default: 'Gurugram, Haryana' },
    vehicle: { type: String, required: true },
    serviceTag: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, required: true },
    source: { type: String, default: 'Studio Verified' },
    dateLabel: { type: String, default: 'Recently' },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);
