import React, { useState } from 'react';
import { ShoppingBag, Search, Heart, User, Sparkles, LogOut, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useNavigate, Link } from 'react-router-dom';
import CurrencySelector from './CurrencySelector';
import WishlistSidebar from './WishlistSidebar';

const Navbar = () => {
    const { cart, setIsCartOpen, user, logout, wishlist, searchQuery, setSearchQuery } = useStore();
    const navigate = useNavigate();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="glass-morphism"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '1rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}
        >
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                <div
                    className="premium-gradient pulse-animation"
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <Sparkles color="white" size={24} />
                </div>
                <h1 style={{ fontSize: '1.5rem', margin: 0 }}>VELO</h1>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Shop</Link>
                <a
                    href="#shop"
                    onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500, cursor: 'pointer' }}
                >
                    Styles
                </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <CurrencySelector />

                <div className="glass-morphism" style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    gap: '0.5rem'
                }}>
                    <Search size={18} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            outline: 'none',
                            width: '150px',
                            fontSize: '0.9rem'
                        }}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{ background: 'none', color: 'var(--text-muted)', padding: 0 }}
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setIsWishlistOpen(true)}
                        style={{ position: 'relative', cursor: 'pointer' }}
                    >
                        <Heart size={22} color="var(--text-muted)" fill={wishlist.length > 0 ? '#ec4899' : 'none'} />
                        {wishlist.length > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    background: '#ec4899',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    fontSize: '0.7rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}
                            >
                                {wishlist.length}
                            </motion.span>
                        )}
                    </motion.div>

                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        {user ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    border: '2px solid var(--primary)',
                                    background: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontWeight: 700,
                                    fontSize: '0.9rem'
                                }}>
                                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                </div>
                                <button
                                    onClick={logout}
                                    style={{
                                        background: 'none',
                                        color: 'var(--text-muted)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    <LogOut size={20} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <User
                                size={22}
                                color="var(--text-muted)"
                                cursor="pointer"
                                onClick={() => navigate('/auth')}
                            />
                        )}
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setIsCartOpen(true)}
                        style={{ position: 'relative', cursor: 'pointer' }}
                    >
                        <ShoppingBag size={22} color="var(--primary)" />
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    background: 'var(--secondary)',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    fontSize: '0.7rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </motion.div>
                </div>
            </div>

            <WishlistSidebar isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
        </motion.nav>
    );
};

export default Navbar;
