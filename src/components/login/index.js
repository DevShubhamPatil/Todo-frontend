import React, { useState } from 'react';
import axios from 'axios';
import './index.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        // Strong password: at least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let formErrors = {};

        if (!validateEmail(email)) {
            formErrors.email = 'Please enter a valid email address.';
        }

        if (!validatePassword(password)) {
            formErrors.password = 'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.';
        }

        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        setErrors({});

        try {
            const response = await axios.post('http://localhost:8080/user/login', { email, password });
            // Handle successful login, e.g., redirect or store token
            console.log('Login successful', response.data);
            localStorage.setItem('userInfo', JSON.stringify(response.data.data));
            navigate("/todos");
        } catch (error) {
            // Handle error, e.g., show error message
            console.error('Login failed', error);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h1 className="login-heading">Todo App</h1>
                <div className="form-group">
                    <label className="form-label" htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />
                    {errors.email && <div className="error">{errors.email}</div>}
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        className={`form-input ${errors.password ? 'error' : ''}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                    {errors.password && <div className="error">{errors.password}</div>}
                </div>
                <button type="submit" className="login-button">Login</button>
                <div className="links">
                    <a href="/signup" className="link">Sign Up</a>
                    <a href="/forgot-password" className="link">Forgot Password</a>
                </div>
            </form>
        </div>
    );
};

export default Login;
