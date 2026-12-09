
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    // Contact Name
    name: {
      type: String,
      required: true,
      trim: true
    },

    // Contact Email
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },

    // Contact Phone
    phone: {
      type: String,
      required: true,
      trim: true
    },

    // Contact Category
    category: {
      type: String,
      enum: ["Personal", "Work", "Family", "Other"],
      default: "Personal"
    },

    // Favourite Contact
    favourite: {
      type: Boolean,
      default: false
    },

    // Contact Birthday
    birthday: {
      type: Date,
      default: null
    },

    // Additional Notes
    notes: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Create Contact Model
const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
