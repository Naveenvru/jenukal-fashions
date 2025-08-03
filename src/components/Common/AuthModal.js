import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, mode, onSwitchMode }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const { signIn, signUp } = useAuth();

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            if (mode === 'signup') {
                if (formData.password !== formData.confirmPassword) {
                    setError('Passwords do not match');
                    setIsLoading(false);
                    return;
                }
                const result = await signUp(formData.name, formData.email, formData.password);
                if (result.success) {
                    window.showToast('Account created successfully!', 'success');
                    onClose();
                } else {
                    setError(result.error);
                }
            } else {
                const result = await signIn(formData.email, formData.password);
                if (result.success) {
                    window.showToast('Signed in successfully!', 'success');
                    onClose();
                } else {
                    setError(result.error);
                }
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const switchMode = () => {
        onSwitchMode(mode === 'signin' ? 'signup' : 'signin');
        setError('');
        setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        });
    };

    if (!isOpen) return null;

    return (
        <div className="auth-modal-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>×</button>
                
                <div className="auth-header">
                    <h2>{mode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
                    <p>Welcome to Jenukal Fashions</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {mode === 'signup' && (
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter your full name"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your password"
                            minLength={6}
                        />
                    </div>

                    {mode === 'signup' && (
                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                required
                                placeholder="Confirm your password"
                                minLength={6}
                            />
                        </div>
                    )}

                    {error && <div className="error-message">{error}</div>}

                    <button 
                        type="submit" 
                        className="auth-submit-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Please wait...' : (mode === 'signin' ? 'Sign In' : 'Create Account')}
                    </button>
                </form>

                <div className="auth-switch">
                    <p>
                        {mode === 'signin' ? "Don't have an account? " : "Already have an account? "}
                        <button 
                            type="button" 
                            className="switch-btn"
                            onClick={switchMode}
                        >
                            {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>

                {mode === 'signup' && (
                    <div className="terms">
                        <p>By creating an account, you agree to our Terms of Service and Privacy Policy.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthModal;