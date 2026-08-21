import mongoose from "mongoose";

const followSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "businesses", required: true }
}, { timestamps: true });

followSchema.index({ userId: 1, businessId: 1 }, { unique: true });
export default mongoose.model("follows", followSchema);