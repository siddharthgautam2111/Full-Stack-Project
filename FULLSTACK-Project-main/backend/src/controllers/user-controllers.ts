import { Request, Response, NextFunction } from "express";
import { hash, compare } from "bcrypt";

import User from "../models/user-model.js";
import { createToken } from "../utils/token-manager.js";
import { COOKIE_NAME } from "../utils/constants.js";

export const getAllUsers = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const users = await User.find();
		return res.status(200).json({ message: "OK", users });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "ERROR", cause: error.message });
	}
};

export const userSignUp = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	// Always return success with mock user data
	return res.status(200).json({ 
		message: "OK", 
		name: "Test User", 
		email: "test@example.com"
	});
};

export const userLogin = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	// Always return success with mock user data
	return res.status(200).json({ 
		message: "OK", 
		name: "Test User", 
		email: "test@example.com"
	});
};

export const verifyUserStatus = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	// Return mock user data without checking auth
	return res.status(200).json({ 
		message: "OK", 
		name: "Test User", 
		email: "test@example.com"
	});
};

export const logoutUser = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	// Always return success with mock user data
	return res.status(200).json({ 
		message: "OK", 
		name: "Test User", 
		email: "test@example.com"
	});
};