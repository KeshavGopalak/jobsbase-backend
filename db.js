import mongoose from "mongoose";
import User from "./models/user_model.js";
import Business from "./models/business_model.js";

export const mconn = async () => {
    const uri = process.env.URI;
    if (!uri) throw new Error("URI is not configured");
    await mongoose.connect(uri);
    await Promise.all([
        User.updateMany({ $or: [{ role: { $exists: false } }, { role: null }] }, { $set: { role: "user" } }),
        Business.updateMany({ $or: [{ role: { $exists: false } }, { role: null }] }, { $set: { role: "business" } })
    ]);
    console.log("Database connected");
};