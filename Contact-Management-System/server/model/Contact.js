import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true
    },
    category: {
      type: String,
      enum: ["Personal", "Work", "Family", "Other"],
      default: "Personal"
    },
    notes: {
      type: String,
      trim: true,
      default: ""
    },
    favourite: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
