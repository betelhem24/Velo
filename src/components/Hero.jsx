import React from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowRight, ShoppingBag as BagIcon, Shield, Zap, Globe } from 'lucide-react';

const Hero = () => {
    const scrollToShop = () => {
        const shop = document.getElementById('shop');
        shop?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <div style={{
                padding: '160px 0 80px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background Glows */}
                <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)', zIndex: -1 }}></div>
                <div style={{ position: 'absolute', bottom: '0', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)', zIndex: -1 }}></div>

                <div className="container" style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '100px',
                            background: 'rgba(99, 102, 241, 0.1)',
                            border: '1px solid rgba(99, 102, 241, 0.2)',
                            color: 'var(--primary)',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            marginBottom: '1.5rem'
                        }}>
                            <Users size={16} />
                            <span>5,000+ Active Squads Today</span>
                        </div>

                        <h2 style={{
                            fontSize: '4.5rem',
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                            background: 'linear-gradient(to right, #fff, #94a3b8)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            Shopping is Better <br />
                            <span style={{
                                background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>Together.</span>
                        </h2>

                        <p style={{
                            fontSize: '1.2rem',
                            color: 'var(--text-muted)',
                            marginBottom: '2.5rem',
                            maxWidth: '500px'
                        }}>
                            Velo is the world's first social-group buying platform. Join a squad, unlock wholesale prices, and style your life together.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={scrollToShop} className="primary-btn" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '1.1rem',
                                padding: '1rem 2rem'
                            }}>
                                Explore Trends <ArrowRight size={20} />
                            </button>
                            <button
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                                className="glass-morphism"
                                style={{
                                    padding: '1rem 2rem',
                                    borderRadius: '12px',
                                    color: 'white',
                                    fontWeight: 600,
                                    cursor: 'pointer'
                                }}
                            >
                                Learn How Squads Work
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        style={{ position: 'relative' }}
                    >
                        <div className="glass-card" style={{
                            padding: '1rem',
                            overflow: 'hidden',
                            aspectRatio: '1',
                            position: 'relative'
                        }}>
                            <img
                                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000"
                                alt="Hero Fashion"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    borderRadius: '16px'
                                }}
                            />

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="glass-morphism"
                                style={{
                                    position: 'absolute',
                                    bottom: '40px',
                                    left: '-40px',
                                    padding: '1.5rem',
                                    borderRadius: '20px',
                                    display: 'flex',
                                    gap: '1rem',
                                    alignItems: 'center',
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                                }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: 'var(--secondary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <BagIcon color="white" size={24} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Latest Squad Item</p>
                                    <p style={{ fontWeight: 800 }}>Save up to 60%</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Info Section */}
            <section id="how-it-works" style={{ padding: '80px 0', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', margin: '4rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div className="premium-gradient" style={{ width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <Users size={24} color="white" />
                        </div>
                        <h3>Join a Squad</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Find an item you love and join an active shopping squad to unlock lower prices.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div className="premium-gradient" style={{ width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <Zap size={24} color="white" />
                        </div>
                        <h3>Lock the Deal</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Once the squad fills up, the bulk price is activated for everyone automatically.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div className="premium-gradient" style={{ width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <Shield size={24} color="white" />
                        </div>
                        <h3>Secure Shipping</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Items are shipped individually to your doorstep. Safe, fast, and high quality.</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;
