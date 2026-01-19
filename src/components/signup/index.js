import React, { useState } from 'react';
import axios from 'axios';
import './index.css';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        // Strong password: at least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    };

    const validateName = (name) => {
        return name.trim().length >= 2;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let formErrors = {};

        if (!validateName(firstName)) {
            formErrors.firstName = 'First name must be at least 2 characters long.';
        }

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
            const response = await axios.post('http://localhost:8080/user/signup', { 'firstName':firstName, 'lastName':lastName, 'email':email, 'password':password });
            // Handle successful signup, e.g., redirect or store token
            console.log('Signup successful', response.data);
            navigate("/");
        } catch (error) {
            // Handle error, e.g., show error message
            console.error('Signup failed', error);
        }
    };

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit}>
                <h1 className="signup-heading">Todo App - Sign Up</h1>
                <div className="form-group">
                    <label className="form-label" htmlFor="firstName">First Name:</label>
                    <input
                        type="text"
                        id="firstName"
                        className={`form-input ${errors.firstName ? 'error' : ''}`}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Enter your first name"
                        required
                    />
                    {errors.firstName && <div className="error">{errors.firstName}</div>}
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="lastName">Last Name:</label>
                    <input
                        type="text"
                        id="lastName"
                        className={`form-input ${errors.lastName ? 'error' : ''}`}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Enter your last name"
                    />
                    {errors.lastName && <div className="error">{errors.lastName}</div>}
                </div>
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
                   
                </div>
                 {errors.email && <div className="error">{errors.email}</div>}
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
                    
                </div>
                {errors.password && <div className="error">{errors.password}<br/><br/></div>}
                <button type="submit" className="signup-button">Sign Up</button>
                <div className="links">
                    <a href="/" className="link">Already have an account? Login</a>
                </div>
            </form>
        </div>
    );
};

export default Signup;