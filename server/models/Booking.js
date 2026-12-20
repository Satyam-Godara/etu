import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    trackingCode: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    vehicleModel: { type: String, required: true },
    vehicleClass: {
      type: String,
      enum: ['Sedan / Hatch', 'Luxury SUV', 'Supercar / Exotic'],
      required: true,
    },
    selectedServices: [{ type: String }],
    carePlan: { type: String, default: 'One-Time Studio Build' },
    estimatedTotalInr: { type: Number, required: true },
    preferredDate: { type: String, required: true },
    currentStage: { type: Number, min: 1, max: 5, default: 1 },
    stageLabel: { type: String, default: 'Bay Reserved & Intake Scheduled' },
    bayNumber: { type: String, default: 'Bay 02 — PPF Cleanroom' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);
