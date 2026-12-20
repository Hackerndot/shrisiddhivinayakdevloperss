import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['phone', 'whatsapp', 'email', 'site'],
    default: 'site',
    required: true
  },
  name: {
    type: String,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    trim: true
  },
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Closed', 'Spam'],
    default: 'New'
  },
}, {
  timestamps: true
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;