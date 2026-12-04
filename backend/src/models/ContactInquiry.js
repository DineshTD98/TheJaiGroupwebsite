import mongoose from "mongoose";

const contactInquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    company: { type: String, trim: true, maxlength: 160, default: "" },
    corridor: { type: String, trim: true, maxlength: 160, default: "" },
    subject: { type: String, trim: true, maxlength: 200, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 10000 },
  },
  { timestamps: true, versionKey: false },
);

export default mongoose.models.ContactInquiry ||
  mongoose.model("ContactInquiry", contactInquirySchema);
