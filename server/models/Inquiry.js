import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    vehicle: { type: String, required: true },
    vehicleClass: { type: String, default: '' },
    selectedServices: [{ type: String }],
    preferredDate: { type: String, default: '' },
    desk: {
      type: String,
      enum: ['PPF & Custom Paint', 'Service, Performance & Audio', 'General / Studio Visit'],
      default: 'PPF & Custom Paint',
    },
    message: { type: String, required: true },
    status: { type: String, default: 'Received' },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
