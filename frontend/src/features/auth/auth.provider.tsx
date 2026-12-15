import type { PropsWithChildren } from "react";
import type { User } from "./auth.types";
import { useState, useMemo } from "react";
import { AuthContext } from "../../contexts/AuthContext";

export const AuthProvider = ({ children }: PropsWithChildren) => {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);

    const value = useMemo(   // Memoize the context value to optimize performance
        () => ({
            user,
            setUser,
            loading,
            setLoading,
        }),
        [user, loading]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};