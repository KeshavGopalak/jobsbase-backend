import Chat from "../models/chat_model.js";

// Controller to check if a chat contact exists between two users, and create if not
export const findOrCreateContact = async (req, res) => {
	try {
		const { u1, user1_type, u2, user2_type, message, sender, receiver } = req.body;
		if (!u1 || !u2) {
			return res.status(400).json({ error: "Both user IDs are required." });
		}

		// If message is being sent, sender and receiver are required
		if (message && (!sender || !receiver)) {
			return res.status(400).json({ error: "Sender and receiver are required when sending a message." });
		}

		const chatId = [u1, u2].sort().join(":");
		let chat = await Chat.findById(chatId);

		if (chat) {
			// If message is present, add to chats array
			if (message) {
				const msgObj = {
					id: Date.now().toString(),
					source: sender,
					destination: receiver,
					message: message,
					timestamps: new Date()
				};
				chat.chats.push(msgObj);
				await chat.save();
				return res.status(200).json({ message: "Message saved to existing chat", chat });
			}
			return res.status(200).json({ message: "Chat contact found", chat });
		} else {
			// If message is present, add as first message
			let chatsArr = [];
			if (message) {
				chatsArr.push({
					id: Date.now().toString(),
					source: sender,
					destination: receiver,
					message: message,
					timestamps: new Date()
				});
			}
			chat = new Chat({
				_id: chatId,
				u1,
				user1_type,
				u2,
				user2_type,
				chats: chatsArr
			});
			await chat.save();
			if (message) {
				return res.status(201).json({ message: "Chat created and message saved", chat });
			} else {
				return res.status(201).json({ message: "No contact found, creating contact", chat });
			}
		}
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};

export const getContacts = async (req, res) => {
try{
	const { userId } = req.params;
	if(!userId){
		return res.status(400).json({error:"User ID is required"});
	}
	const chats = await Chat.find({
		$or: [
			{ u1: userId },
			{ u2: userId }
		]
	});

	if(!chats || chats.length === 0){
		return res.status(404).json({error:"No contacts found"});
	}

	// Map to return only relevant contact info
	const contacts = chats.map(chat => {
		const contactId = chat.u1 === userId ? chat.u2 : chat.u1;
		const contactType = chat.u1 === userId ? chat.user2_type : chat.user1_type;
		const lastMessage = chat.chats.length > 0 ? chat.chats[chat.chats.length - 1] : null;
		return {
			contactId,
			contactType,
			lastMessage
		};
	});

	return res.status(200).json({contacts});
}
catch(err){
	return res.status(500).json({error: err.message});
}
};