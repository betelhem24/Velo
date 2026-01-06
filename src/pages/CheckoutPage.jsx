import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, CreditCard, Sparkles, CheckCircle, ArrowRight, User, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const { cart, cartTotal, cartSavings, getPriceWithSymbol, user } = useStore();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        address: '',
        city: '',
        zip: '',
        country: 'Israel',
        cardName: user?.name || '',
        cardNumber: ''
    });
    const navigate = useNavigate();

    if (cart.length === 0 && step !== 3) {
        return (
            <div style={{ padding: '200px', textAlign: 'center' }}>
                <h2>Your bag is empty!</h2>
                <button className="primary-btn" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>Back to Shop</button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '160px 0 100px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem' }}>

                {/* Main Flow */}
                <div>
                    {step < 3 && (
                        <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: step >= 1 ? 'var(--primary)' : 'var(--text-muted)' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step >= 1 ? 'var(--primary)' : 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>1</div>
                                <span style={{ fontWeight: 700 }}>Shipping</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: step >= 2 ? 'var(--primary)' : 'var(--text-muted)' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step >= 2 ? 'var(--primary)' : 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>2</div>
                                <span style={{ fontWeight: 700 }}>Payment</span>
                            </div>
                        </div>
                    )}

                    <AnimatePresence mode='wait'>
                        {step === 1 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                                <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Shipping Details</h2>
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                        <MapPin size={20} color="var(--text-muted)" />
                                        <input type="text" placeholder="Street Address" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                            <input type="text" placeholder="City" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                                        </div>
                                        <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                            <input type="text" placeholder="ZIP Code" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.zip} onChange={(e) => setFormData({ ...formData, zip: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="glass-morphism" style={{ padding: '1rem', borderRadius: '12px' }}>
                                        <select style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}>
                                            <option value="Israel">Israel</option>
                                            <option value="Ethiopia">Ethiopia</option>
                                            <option value="USA">USA</option>
                                            <option value="Europe">Europe</option>
                                        </select>
                                    </div>
                                    <button className="primary-btn" onClick={() => setStep(2)} style={{ padding: '1.2rem', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>Continue to Payment <ArrowRight size={20} /></button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                                <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Payment Method</h2>
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                        <div className="glass-card" style={{ padding: '1rem 2rem', border: '2px solid var(--primary)', flex: 1, textAlign: 'center' }}>
                                            <CreditCard size={24} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
                                            <p style={{ fontWeight: 700 }}>Credit Card</p>
                                        </div>
                                        <div className="glass-morphism" style={{ padding: '1rem 2rem', opacity: 0.5, flex: 1, textAlign: 'center' }}>
                                            <div style={{ fontWeight: 700 }}>PayPal</div>
                                        </div>
                                    </div>
                                    <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                        <User size={20} color="var(--text-muted)" />
                                        <input type="text" placeholder="Cardholder Name" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.cardName} onChange={(e) => setFormData({ ...formData, cardName: e.target.value })} />
                                    </div>
                                    <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '12px', gap: '0.8rem' }}>
                                        <CreditCard size={20} color="var(--text-muted)" />
                                        <input type="text" placeholder="Card Number" style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} value={formData.cardNumber} onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })} />
                                    </div>
                                    <button className="primary-btn" onClick={() => setStep(3)} style={{ padding: '1.2rem', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>Complete Order <Sparkles size={20} /></button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '4rem 0' }}>
                                <div className="premium-gradient pulse-animation" style={{ width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckCircle size={50} color="white" />
                                </div>
                                <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Order Confirmed!</h2>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem' }}>Your squad has been joined and the deal is locked. Expect your items in 3-5 days.</p>
                                <button className="primary-btn" onClick={() => navigate('/')} style={{ padding: '1rem 2.5rem' }}>Back to Shopping</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Sidebar Summary */}
                {step < 3 && (
                    <aside>
                        <div className="glass-card" style={{ padding: '2rem', position: 'sticky', top: '120px' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
                            <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                                {cart.map(item => (
                                    <div key={`${item.id}-${item.isGroupBuy}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>{item.quantity}x {item.name}</span>
                                        <span>{getPriceWithSymbol((item.isGroupBuy ? item.groupPrice : item.price) * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                                    <span>{getPriceWithSymbol(cartTotal + cartSavings)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                                    <span style={{ fontWeight: 600 }}>Squad Savings</span>
                                    <span style={{ fontWeight: 800 }}>-{getPriceWithSymbol(cartSavings)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 800 }}>
                                    <span>Total</span>
                                    <span>{getPriceWithSymbol(cartTotal)}</span>
                                </div>
                            </div>

                            <div style={{ marginTop: '2rem', display: 'grid', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <ShieldCheck size={16} color="var(--primary)" />
                                    <span>Secure SSL Encrypted Payment</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <Truck size={16} color="var(--primary)" />
                                    <span>Free tracked shipping included</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
