import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
    ownerId: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, default: "course" },
    tags: [{ type: String }],
    fileName: { type: String },
    fileData: { type: String },
    mimeType: { type: String },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("content", contentSchema);