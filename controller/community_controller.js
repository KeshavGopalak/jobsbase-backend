import User from "../models/user_model.js";
import Business from "../models/business_model.js";
import Follow from "../models/follow_model.js";
import Notification from "../models/notification_model.js";

export const listBusinesses = async (_req, res) => {
    try {
        const businesses = await Business.find().select("name email phone description image website").sort({ name: 1 });
        return res.json(businesses);
    } catch { return res.status(500).json({ error: "Failed to load businesses" }); }
};

export const toggleFollow = async (req, res) => {
    try {
        const { userId, businessId } = req.body;
        if (!userId || !businessId) return res.status(400).json({ error: "userId and businessId are required" });
        const existing = await Follow.findOne({ userId, businessId });
        if (existing) {
            await existing.deleteOne();
            await User.findByIdAndUpdate(userId, { $pull: { followedBusinesses: businessId } });
            return res.json({ following: false });
        }
        await Follow.create({ userId, businessId });
        await User.findByIdAndUpdate(userId, { $addToSet: { followedBusinesses: businessId } });
        await Notification.create({ recipientId: businessId.toString(), title: "New follower", message: "Someone started following your business.", type: "follow" });
        return res.status(201).json({ following: true });
    } catch (error) { return res.status(500).json({ error: error.message }); }
};

export const getFollowing = async (req, res) => {
    try {
        const follows = await Follow.find({ userId: req.params.userId }).populate("businessId", "name description image website");
        return res.json({ following: follows });
    } catch (error) { return res.status(500).json({ error: error.message }); }
};