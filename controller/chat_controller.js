// controllers/chat_controller.js
import Chat from "../models/chat_model.js";
import User from "../models/user_model.js";
import Business from "../models/business_model.js";

const makeChatId = (a,b) => [a,b].sort().join(":");

export const findOrCreateContact = async (req, res) => {
  try {
    const { u1, user1_type, u2Email, u2: requestedU2, user2_type, message, sender, receiver } = req.body;
    let u2 = requestedU2;
    if (!u2 && u2Email) {
      const email = u2Email.trim().toLowerCase();
      const account = await User.findOne({ email }) || await Business.findOne({ email });
      if (account) u2 = String(account._id);
    }
    if (!u1 || !u2) return res.status(404).json({ error: "The applicant account could not be found." });

    const chatId = makeChatId(u1, u2);
    let chat = await Chat.findById(chatId);

    if (!chat) {
      chat = new Chat({
        _id: chatId,
        u1,
        user1_type,
        u2,
        user2_type,
        chats: []
      });
    }

    if (message) {
      const messageSender = req.auth?.id || sender || u1;
      const messageReceiver = receiver || u2;

      const msgObj = {
        id: Date.now().toString(),
        source: messageSender,
        destination: messageReceiver,
        message,
        timestamps: new Date()
      };
      chat.chats.push(msgObj);
      await chat.save();
      return res.status(200).json({ message: "Message saved", chat });
    } else {
      // just return or create an empty chat
      await chat.save();
      return res.status(201).json({ message: "Chat created", chat });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const getContacts = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ error: "User ID is required" });

    const chats = await Chat.find({ $or: [{ u1: userId }, { u2: userId }] }).sort({ updatedAt: -1 });

    if (!chats || chats.length === 0) return res.status(200).json({ contacts: [] });

    const contacts = await Promise.all(chats.map(async (chat) => {
      const isFirstUser = String(chat.u1) === String(userId);
      const contactId = isFirstUser ? chat.u2 : chat.u1;
      const contactType = isFirstUser ? chat.user2_type : chat.user1_type;
      const lastMessage = chat.chats.length > 0 ? chat.chats[chat.chats.length - 1] : null;
      const account = await User.findById(contactId).select("firstname lastname email") || await Business.findById(contactId).select("name email");
      return {
        chatId: chat._id,
        contactId,
        contactType,
        lastMessage,
        contactName: account?.name || [account?.firstname, account?.lastname].filter(Boolean).join(" ") || contactId,
        contactEmail: account?.email
      };
    }));

    return res.status(200).json({ contacts });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const getThread = async (req, res) => {
  try {
    const { u1, u2 } = req.query;
    if (!u1 || !u2) return res.status(400).json({ error: "u1 and u2 are required" });

    const chatId = makeChatId(u1, u2);
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    return res.status(200).json({ chat });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const getUserbyId = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "User ID is required" });
    const user = await User.findById(id) || await Business.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
