import type { FormEventHandler } from "react";
// import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth';


export const Login = () => {

    const { loading, handleLogin } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        await handleLogin({ email, password });
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <h1>Loading...</h1>
            </div>
        )
    }
    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email" name="email" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type="password" name="password" id="password" placeholder="Enter your password" />
                    </div>
                    <button className="button primary-button">Login</button>
                </form>

                <p>Don't have an account? <Link to="/register">Register here</Link></p>

            </div>
        </main>
    )
}