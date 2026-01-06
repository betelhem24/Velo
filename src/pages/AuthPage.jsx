import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { login } = useStore();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate auth logic
        login({
            name: formData.name || formData.email.split('@')[0],
            email: formData.email
        });
        navigate('/');
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '120px 2rem 80px',
            position: 'relative'
        }}>
            {/* Background Decor */}
            <div style={{ position: 'absolute', top: '10%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)', zIndex: -1 }}></div>
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)', zIndex: -1 }}></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card"
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    padding: '3rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div className="premium-gradient pulse-animation" style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '18px',
                        margin: '0 auto 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Sparkles color="white" size={30} />
                    </div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                        {isLogin ? 'Welcome Back' : 'Create Squad Account'}
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {isLogin ? 'Enter your details to access your squad.' : 'Join 5,000+ shoppers saving together.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                    <AnimatePresence mode='wait'>
                        {!isLogin && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                    <User size={20} color="var(--text-muted)" />
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        required
                                        style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                        <Mail size={20} color="var(--text-muted)" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                        <Lock size={20} color="var(--text-muted)" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="primary-btn" style={{
                        padding: '1.2rem',
                        fontSize: '1.1rem',
                        marginTop: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.8rem'
                    }}>
                        {isLogin ? 'Sign In' : 'Sign Up Now'} <ArrowRight size={20} />
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ background: 'none', color: 'var(--primary)', fontWeight: 700, marginLeft: '0.5rem' }}
                        >
                            {isLogin ? 'Sign Up' : 'Login'}
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthPage;
