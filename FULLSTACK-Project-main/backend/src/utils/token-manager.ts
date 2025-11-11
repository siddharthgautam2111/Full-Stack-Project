import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { COOKIE_NAME } from "./constants.js";

export const createToken = (id: string, email: string, expiresIn: string) => {
	const payload = { id, email };

	const token = jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn,
	});

	return token;
};

export const verifyToken = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const token = req.signedCookies[`${COOKIE_NAME}`]; // signed cookies is an object which can contain all of the cookies data

	// Debug: log cookies received so we can inspect why auth-status might return 401
	console.log("verifyToken - signedCookies:", req.signedCookies, "cookies:", req.cookies, "tokenPresent:", !!token);

	if (!token || token.trim() === "") {
		return res.status(401).json({ message: "Token Not Received" });
	}
	// Use synchronous-style verification so we set locals and call next() cleanly.
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET as jwt.Secret);
		res.locals.jwtData = decoded;
		console.log("Token verification successful");
		return next();
	} catch (err: any) {
		console.log("Token verification failed:", err?.message || err);
		return res.status(401).json({ message: "Token Expired" });
	}
};
