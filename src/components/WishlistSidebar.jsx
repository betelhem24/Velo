import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const WishlistSidebar = ({ isOpen, onClose }) => {
    const { products, wishlist, toggleWishlist, addToCart, getPriceWithSymbol } = useStore();

    const wishlistItems = products.filter(p => wishlist.includes(p.id));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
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
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '8px',
                                    background: 'linear-gradient(135deg, #ec4899, #f472b6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Heart size={18} color="white" fill="white" />
                                </div>
                                <h2 style={{ fontSize: '1.5rem' }}>My Wishlist</h2>
                            </div>
                            <button onClick={onClose} style={{ background: 'none', color: 'var(--text-muted)' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '2rem', paddingRight: '0.5rem' }}>
                            {wishlistItems.length === 0 ? (
                                <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
                                    <Heart size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                                    <p>Your wishlist is empty.</p>
                                    <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Click the heart icon on products to save them here!</p>
                                </div>
                            ) : (
                                wishlistItems.map(item => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        className="glass-card"
                                        style={{
                                            padding: '1rem',
                                            marginBottom: '1rem',
                                            display: 'grid',
                                            gridTemplateColumns: '80px 1fr',
                                            gap: '1rem'
                                        }}
                                    >
                                        <Link to={`/product/${item.id}`} onClick={onClose}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={{
                                                    width: '100%',
                                                    height: '100px',
                                                    objectFit: 'cover',
                                                    borderRadius: '12px'
                                                }}
                                            />
                                        </Link>
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Link
                                                    to={`/product/${item.id}`}
                                                    onClick={onClose}
                                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                                >
                                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{item.name}</h4>
                                                </Link>
                                                <button
                                                    onClick={() => toggleWishlist(item.id)}
                                                    style={{ background: 'none', color: '#ec4899' }}
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>

                                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                                    Solo: {getPriceWithSymbol(item.price)}
                                                </span>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 700 }}>
                                                    Squad: {getPriceWithSymbol(item.groupPrice)}
                                                </span>
                                            </div>

                                            <button
                                                onClick={() => {
                                                    addToCart(item, true);
                                                    onClose();
                                                }}
                                                className="primary-btn"
                                                style={{
                                                    width: '100%',
                                                    padding: '0.6rem',
                                                    fontSize: '0.9rem',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    gap: '0.5rem'
                                                }}
                                            >
                                                <ShoppingBag size={16} /> Add to Cart
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {wishlistItems.length > 0 && (
                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                <p style={{ color: 'white', fontSize: '0.9rem', textAlign: 'center' }}>
                                    {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default WishlistSidebar;
