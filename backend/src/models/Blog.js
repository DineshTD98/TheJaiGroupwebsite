import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required."],
      trim: true,
    },
    formatType: {
      type: String,
      enum: ["post", "pdf", "document"],
      default: "post",
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      default: "Market Entry & Trade",
    },
    author: {
      type: String,
      required: [true, "Author is required."],
      trim: true,
    },
    authorRole: {
      type: String,
      trim: true,
      default: "Senior Practice Lead",
    },
    authorInitials: {
      type: String,
      trim: true,
      default: "JG",
    },
    readTime: {
      type: String,
      trim: true,
      default: "5 min read",
    },
    date: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    summary: {
      type: String,
      required: [true, "Summary is required."],
      trim: true,
    },
    content: {
      type: String,
      trim: true,
      default: "",
    },
    attachment: {
      fileName: { type: String, default: "" },
      mimeType: { type: String, default: "" },
      fileSize: { type: Number, default: 0 },
      dataUrl: { type: String, default: "" },
    },
    tags: {
      type: [String],
      default: [],
    },
    isUserUploaded: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
