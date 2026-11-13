
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254
    },

    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: ''
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Contact ||
  mongoose.model('Contact', contactSchema);
