import Content from "../models/content_model.js";
import Notification from "../models/notification_model.js";

export const createContent = async (req, res) => {
    try {
        const { ownerId, title, description, category, tags, fileName, fileData, mimeType } = req.body;
        if (!ownerId || !title || !description || !fileData) return res.status(400).json({ error: "Title, description, owner, and file are required" });
        const content = await Content.create({ ownerId, title, description, category, tags: Array.isArray(tags) ? tags : String(tags || "").split(",").map((tag) => tag.trim()).filter(Boolean), fileName, fileData, mimeType });
        return res.status(201).json(content);
    } catch (error) { return res.status(500).json({ error: error.message }); }
};

export const listApprovedContent = async (_req, res) => {
    try { return res.json(await Content.find({ status: "approved" }).sort({ createdAt: -1 })); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};

export const listPendingContent = async (_req, res) => {
    try { return res.json(await Content.find({ status: "pending" }).sort({ createdAt: -1 }).select("-fileData")); }
    catch (error) { return res.status(500).json({ error: error.message }); }
};

export const moderateContent = async (req, res) => {
    try {
        const content = await Content.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (!content) return res.status(404).json({ error: "Content not found" });
        await Notification.create({ recipientId: content.ownerId, title: `Content ${content.status}`, message: `Your upload "${content.title}" was ${content.status}.`, type: "content" });
        return res.json(content);
    } catch (error) { return res.status(500).json({ error: error.message }); }
};