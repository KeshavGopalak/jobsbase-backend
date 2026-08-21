import User from "../models/user_model.js";
import Business from "../models/business_model.js";
import Chat from "../models/chat_model.js";
import Content from "../models/content_model.js";
import Report from "../models/report_model.js";

export const getDashboard = async (_req, res) => {
    try {
        const [users, businesses, chats, reports, content, pendingContent, recentUsers, recentBusinesses, recentChats, recentReports] = await Promise.all([
            User.countDocuments(),
            Business.countDocuments(),
            Chat.countDocuments(),
            Report.countDocuments(),
            Content.countDocuments(),
            Content.countDocuments({ status: "pending" }),
            User.find().select("firstname lastname email role createdAt").sort({ createdAt: -1 }).limit(5).lean(),
            Business.find().select("name email role createdAt").sort({ createdAt: -1 }).limit(5).lean(),
            Chat.find().select("u1 u2 chats updatedAt").sort({ updatedAt: -1 }).limit(5).lean(),
            Report.find().select("subject status createdAt").sort({ createdAt: -1 }).limit(5).lean()
        ]);
        return res.json({ metrics: { users, businesses, chats, reports, content, pendingContent }, recentUsers, recentBusinesses, recentChats, recentReports });
    } catch (error) { return res.status(500).json({ error: error.message }); }
};

export const getReports = async (_req, res) => {
    try { return res.json(await Report.find().sort({ createdAt: -1 })); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};

export const createReport = async (req, res) => {
    try {
        const { reporterId, subject, description } = req.body;
        if (!reporterId || !subject || !description) return res.status(400).json({ error: "Report details are required" });
        return res.status(201).json(await Report.create({ reporterId, subject, description }));
    } catch (error) { return res.status(500).json({ error: error.message }); }
};