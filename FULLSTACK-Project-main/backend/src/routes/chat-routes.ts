import express from "express";
import { verifyToken } from "../utils/token-manager.js";
import { chatCompletionValidator, validate } from "../utils/validators.js";
import { deleteAllChats, generateChatCompletion, getAllChats } from "../controllers/chat-controllers.js";

const chatRoutes = express.Router();

// test
chatRoutes.get("/", (req, res, next) => {
	console.log("hi");
	res.send("hello from chatRoutes");
});

// removed auth checks - all routes public now
chatRoutes.post("/new", generateChatCompletion);
chatRoutes.get("/all-chats", getAllChats);
chatRoutes.delete("/delete-all-chats", deleteAllChats);

export default chatRoutes;
