import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
    reporterId: { type: String, required: true },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["open", "reviewing", "resolved"], default: "open" }
}, { timestamps: true });

export default mongoose.model("reports", reportSchema);