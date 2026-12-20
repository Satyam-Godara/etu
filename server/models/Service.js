import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Protection', 'Paint', 'Detailing', 'Performance', 'Audio'],
      required: true,
    },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    warranty: { type: String, required: true },
    turnaroundDays: { type: Number, required: true },
    basePriceInr: { type: Number, required: true },
    highlights: [{ type: String }],
    deskPhone: { type: String, required: true },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
