import type { AuthResponse, LoginInput, RegisterInput } from "../auth.types";
import axios from 'axios';

// Define the base URL for the API
const API_URL = "http://localhost:3000/api/auth";

// Create an Axios instance with the base URL and credentials included
const API = axios.create({
    baseURL: API_URL,
    withCredentials: true, // Include credentials (cookies) in the request
});

export const register = async ({ userName, email, password }: RegisterInput) => {
    try {
        const response = await API.post<AuthResponse>("/register", {
            userName,
            email,
            password
        });
        return response.data;

    } catch (err) {
        console.error("Error registering user:", err);
        throw err;
    }
}

export const login = async ({ email, password }: LoginInput) => {
    try {
        const response = await API.post<AuthResponse>("/login", {
            email,
            password
        });
        return response.data;

    } catch (err) {
        console.error("Error logging in user:", err);
        throw err;
    }
}

export const logout = async () => {
    try {
        const response = await API.post<{ message: string }>("/logout");
        return response.data;
    } catch (err) {
        console.error("Error logging out user:", err);
        throw err;
    }
}

export const getCurrentUser = async () => {
    try {
        const response = await API.get<AuthResponse>("/get-me");
        return response.data;
    } catch (err) {
        console.error("Error fetching current user:", err);
        throw err;
    }
}