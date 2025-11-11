import express from "express";

import {
	getAllUsers,
	userSignUp,
	userLogin,
	verifyUserStatus,
    logoutUser
} from "../controllers/user-controllers.js";

const userRoutes = express.Router(); 

userRoutes.get("/", getAllUsers);

// Remove validation and token checks - always succeed
userRoutes.post("/signup", userSignUp);
userRoutes.post("/login", userLogin);
userRoutes.get("/auth-status", verifyUserStatus);
userRoutes.get("/logout", logoutUser)

export default userRoutes;
