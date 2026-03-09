import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    // We will use localStorage for simplicity
    const [user, setUser] = useState(null);
    const [authTokens, setAuthTokens] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const storedTokens = localStorage.getItem('authTokens');
        if (storedTokens) {
            setAuthTokens(JSON.parse(storedTokens));
            fetchUserProfile(JSON.parse(storedTokens));
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUserProfile = async (tokens) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${tokens.access}`,
                },
            };
            const { data } = await axios.get('http://127.0.0.1:8000/api/users/profile/', config);
            setUser(data);
        } catch (error) {
            console.error(error);
            logoutUser();
        } finally {
            setLoading(false);
        }
    };

    const loginUser = async (email, password) => {
        try {
            const { data } = await axios.post('http://127.0.0.1:8000/api/users/login/', {
                username: email,
                password: password
            });
            setAuthTokens(data);
            localStorage.setItem('authTokens', JSON.stringify(data));
            fetchUserProfile(data);
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const registerUser = async (firstName, email, password) => {
        try {
            const { data } = await axios.post('http://127.0.0.1:8000/api/users/register/', {
                first_name: firstName,
                email: email,
                password: password
            });
            // Automatically log in after registration
            await loginUser(email, password);
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    };

    const logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem('authTokens');
        navigate('/login');
    };

    const contextData = {
        user,
        authTokens,
        loginUser,
        registerUser,
        logoutUser,
    };

    return (
        <AuthContext.Provider value={contextData}>
            {loading ? <div>Loading...</div> : children}
        </AuthContext.Provider>
    );
};
