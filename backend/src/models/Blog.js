import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema(
  {
    fileName: { type: String, trim: true, maxlength: 255 },
    mimeType: { type: String, trim: true, maxlength: 150 },
    fileSize: { type: Number, min: 0, max: 10 * 1024 * 1024 },
    dataUrl: { type: String, maxlength: 14 * 1024 * 1024 },
  },
  { _id: false },
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    formatType: { type: String, enum: ["post", "pdf", "document"], default: "post" },
    category: { type: String, trim: true, maxlength: 120, default: "Strategy & Advisory" },
    author: { type: String, trim: true, maxlength: 120, default: "The Jai Group Advisory" },
    authorRole: { type: String, trim: true, maxlength: 120, default: "Senior Advisor" },
    authorInitials: { type: String, trim: true, maxlength: 4, default: "JG" },
    readTime: { type: String, trim: true, maxlength: 80, default: "5 min read" },
    date: { type: String, trim: true, maxlength: 80, default: () => new Date().toISOString() },
    image: { type: String, maxlength: 14 * 1024 * 1024, default: "" },
    summary: { type: String, required: true, trim: true, maxlength: 2000 },
    content: { type: String, default: "" },
    attachment: { type: attachmentSchema, default: null },
    tags: { type: [String], default: [] },
    isUserUploaded: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

export default mongoose.models.Blog || mongoose.model("Blog", blogSchema);
