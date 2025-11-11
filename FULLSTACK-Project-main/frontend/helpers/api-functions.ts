import axios from "axios";
axios.defaults.baseURL = "http://localhost:5001"; // or your backend domain
axios.defaults.withCredentials = true; // ✅ critical to send cookies

export const userLogin = async (email: string, password: string) => {
	try {
		const response = await axios.post("/user/login", { email, password });
		if (response.status !== 200) {
			throw new Error();
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		throw new Error(`Error! Cannot Login. ${err.message}`);
	}
};

export const userSignup = async (
	name: string,
	email: string,
	password: string
) => {
	try {
		const response = await axios.post("/user/signup", {
			name,
			email,
			password,
		});
		const data = await response.data;
		return data;
	} catch (err: any) {
        console.log(err)
		throw new Error(`Error! Cannot Signup. ${err.message}`);
	}
};

export const getAuthStatus = async () => {
	try {
		const response = await axios.get("/user/auth-status");
		if (response.status !== 200) {
			throw new Error("Could not verify authentication status");
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		throw new Error(err.message);
	}
};

export const postChatRequest = async (message: string) => {
	console.log("hello", message);
	try {
		const response = await axios.post("/chat/new", { message });
		console.log(response);
		// Handle specific error statuses
		if (response.status === 429) {
			throw new Error("OpenAI rate limit: Too many requests. Please wait a moment and try again.");
		}
		if (response.status === 503) {
			throw new Error("OpenAI service is temporarily unavailable. Please try again later.");
		}
		if (response.status !== 200) {
			throw new Error(response.data?.message || "Failed to get response from OpenAI");
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		console.log("postChatRequest error:", err);
		// Axios error with response
		if (err.response) {
			const status = err.response.status;
			const message = err.response.data?.message || err.message;
			if (status === 429) {
				throw new Error("OpenAI rate limit: Too many requests. Please wait a moment and try again.");
			}
			if (status === 503) {
				throw new Error("OpenAI service is temporarily unavailable. Please try again later.");
			}
			throw new Error(message);
		}
		throw new Error(err.message || "Unknown error occurred");
	}
};

export const getAllChats = async () => {
	try {
		const response = await axios.get("/chat/all-chats");
		if (response.status !== 200) {
			throw new Error();
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		console.log(err);
		throw new Error(err.message);
	}
};

export const deleteAllChats = async () => {
	try {
		const response = await axios.delete("/chat/delete-all-chats");
		if (response.status !== 200) {
			throw new Error();
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		console.log(err);
		throw new Error(err.message);
	}
};

export const logoutUser = async () => {
	try {
		const response = await axios.get("/user/logout");
		if (response.status !== 200) {
			throw new Error();
		}
		const data = await response.data;
		return data;
	} catch (err: any) {
		console.log(err);
		throw new Error(err.message);
	}
};
