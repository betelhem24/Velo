import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Minus, Plus, Share2, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const SocialCart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, cartSavings, isCartOpen, setIsCartOpen, getPriceWithSymbol } = useStore();
    const navigate = useNavigate();

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Velo Squad Shopping',
                    text: 'Help me unlock cheaper prices by joining my Velo squad!',
                    url: window.location.origin,
                });
            } catch (err) {
                console.error('Share failed', err);
                if (navigator.clipboard) {
                    try {
                        await navigator.clipboard.writeText(window.location.origin);
                        alert('Link copied to clipboard');
                    } catch (copyErr) {
                        console.error('Copy failed', copyErr);
                        alert('Share this link: ' + window.location.origin);
                    }
                } else {
                    alert('Share this link: ' + window.location.origin);
                }
            }
        } else {
            if (navigator.clipboard) {
                try {
                    await navigator.clipboard.writeText(window.location.origin);
                    alert('Link copied to clipboard');
                } catch (copyErr) {
                    console.error('Copy failed', copyErr);
                    alert('Share this link: ' + window.location.origin);
                }
            } else {
                alert('Share this link: ' + window.location.origin);
            }
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.6)',
                            backdropFilter: 'blur(4px)',
                            zIndex: 2000
                        }}
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="glass-morphism"
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '100%',
                            maxWidth: '450px',
                            zIndex: 2001,
                            padding: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-20px 0 50px rgba(0,0,0,0.5)',
                            borderLeft: '1px solid var(--glass-border)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <div className="premium-gradient" style={{ width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Sparkles size={18} color="white" />
                                </div>
                                <h2 style={{ fontSize: '1.5rem' }}>Your Squad Bag</h2>
                            </div>
                            <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', color: 'var(--text-muted)' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '2rem', paddingRight: '0.5rem' }}>
                            {cart.length === 0 ? (
                                <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
                                    <p>Your bag is empty.</p>
                                    <button onClick={() => setIsCartOpen(false)} className="primary-btn" style={{ marginTop: '1rem' }}>Start Shopping</button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <motion.div
                                        layout
                                        key={`${item.id}-${item.isGroupBuy}`}
                                        className="glass-card"
                                        style={{ padding: '1rem', marginBottom: '1rem', display: 'grid', gridTemplateColumns: '80px 1fr', gap: '1rem', background: item.isGroupBuy ? 'rgba(99, 102, 241, 0.05)' : 'var(--glass)' }}
                                    >
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '12px' }} />
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <h4 style={{ fontSize: '1rem', width: '180px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h4>
                                                <button onClick={() => removeFromCart(item.id, item.isGroupBuy)} style={{ background: 'none', color: 'var(--text-muted)' }}><Trash2 size={16} /></button>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                                {item.isGroupBuy && (
                                                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '100px', background: 'var(--primary)', color: 'white' }}>Squad Buy</span>
                                                )}
                                                <span style={{ color: item.isGroupBuy ? 'var(--primary)' : 'white', fontWeight: 800 }}>
                                                    {getPriceWithSymbol(item.isGroupBuy ? item.groupPrice : item.price)}
                                                </span>
                                            </div>

                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                                <div className="glass-morphism" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '4px 12px', borderRadius: '8px' }}>
                                                    <button onClick={() => updateQuantity(item.id, item.isGroupBuy, -1)} style={{ background: 'none', color: 'white' }}><Minus size={14} /></button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.isGroupBuy, 1)} style={{ background: 'none', color: 'white' }}><Plus size={14} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                                    <span>{getPriceWithSymbol(cartTotal + cartSavings)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                                    <span style={{ fontWeight: 600 }}>Squad Savings</span>
                                    <span style={{ fontWeight: 800 }}>-{getPriceWithSymbol(cartSavings)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.4rem', fontWeight: 800 }}>
                                    <span>Total</span>
                                    <span>{getPriceWithSymbol(cartTotal)}</span>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                                    <button onClick={handleCheckout} className="primary-btn" style={{ padding: '1.2rem', fontSize: '1.1rem' }}>Checkout Now</button>
                                    <button onClick={handleShare} className="glass-morphism" style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', color: 'white', borderRadius: '12px' }}>
                                        <Share2 size={18} /> Invite Friends to Squad
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default SocialCart;
