import mongoose from "mongoose";

const adminCredentialSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, default: "admin" },
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true, versionKey: false },
);

export default mongoose.models.AdminCredential ||
  mongoose.model("AdminCredential", adminCredentialSchema);
