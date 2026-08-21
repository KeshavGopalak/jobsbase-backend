import Notification from "../models/notification_model.js";

export const getNotifications = async (req, res) => {
    try { return res.json(await Notification.find({ recipientId: req.params.userId }).sort({ createdAt: -1 })); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};

export const markNotificationRead = async (req, res) => {
    try { const notification = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true }); return res.json(notification); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};

export const markAllNotificationsRead = async (req, res) => {
    try { await Notification.updateMany({ recipientId: req.params.userId, read: false }, { read: true }); return res.json({ message: "Notifications marked as read" }); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};