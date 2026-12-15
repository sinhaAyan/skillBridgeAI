import type { LoginInput, RegisterInput } from "../auth.types";
import { useContext } from "react";
import { AuthContext } from "../../../contexts/AuthContext";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }: LoginInput) => {
        setLoading(true);
        try {
            const data = await login({ email, password });
            setUser(data.user);
            setLoading(false);
        } catch (err) {
            setLoading(false);
            throw err;
        }
    }

    const handleRegister = async ({ userName, email, password }: RegisterInput) => {
        setLoading(true);
        try {
            const data = await register({ userName, email, password });
            setUser(data.user);
            setLoading(false);
        } catch (err) {
            setLoading(false);
            throw err;
        }
    }

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
            setUser(null);
            setLoading(false);
        } catch (err) {
            setLoading(false);
            console.error("Error logging out:", err);
        }
    }

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout
    }
}