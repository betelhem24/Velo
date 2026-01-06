import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Users } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart, getPriceWithSymbol, wishlist, toggleWishlist } = useStore();
    const isInWishlist = wishlist.includes(product.id);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
            style={{
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                {/* Vibe Badge */}
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '100px',
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    zIndex: 10
                }}>
                    {product.vibe}
                </div>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(product.id);
                    }}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: isInWishlist ? 'rgba(236, 72, 153, 0.3)' : 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(8px)',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isInWishlist ? '#ec4899' : 'white',
                        zIndex: 10,
                        transition: 'all 0.3s ease'
                    }}
                >
                    <Heart size={18} fill={isInWishlist ? '#ec4899' : 'none'} />
                </button>

                <div style={{
                    height: '300px',
                    overflow: 'hidden'
                }}>
                    <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                    />
                </div>

                <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{product.category}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#fbbf24' }}>
                            <Star size={14} fill="#fbbf24" />
                            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{product.rating}</span>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', height: '2.4rem', overflow: 'hidden' }}>
                        {product.name}
                    </h3>
                </div>
            </Link>

            <div style={{ padding: '0 1.5rem 1.5rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                }}>
                    {/* Individual Buy */}
                    <div
                        onClick={() => addToCart(product, false)}
                        className="glass-morphism"
                        style={{
                            padding: '0.8rem',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            textAlign: 'center'
                        }}
                    >
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Solo Buy</p>
                        <p style={{ fontWeight: 700 }}>{getPriceWithSymbol(product.price)}</p>
                    </div>

                    {/* Group Buy */}
                    <div
                        onClick={() => addToCart(product, true)}
                        className="premium-gradient"
                        style={{
                            padding: '0.8rem',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            textAlign: 'center',
                            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
                        }}
                    >
                        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)' }}>Squad Buy</p>
                        <p style={{ fontWeight: 700 }}>{getPriceWithSymbol(product.groupPrice)}</p>
                    </div>
                </div>

                <button
                    onClick={() => addToCart(product, true)}
                    className="primary-btn"
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                    <Users size={18} /> Join a Squad
                </button>
            </div>
        </motion.div>
    );
};

const ProductGrid = () => {
    const { products, activeMood, setActiveMood, searchQuery } = useStore();

    // Filter by mood/vibe
    let filtered = activeMood === 'All'
        ? products
        : products.filter(p => p.vibe === activeMood);

    // Filter by search query
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.vibe.toLowerCase().includes(query)
        );
    }

    return (
        <div className="container" style={{ paddingBottom: '100px' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '3rem'
            }}>
                <h2 style={{ fontSize: '2.5rem' }}>Hot Deals</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {['All', 'Streetwear', 'Classy', 'Boho', 'Elegant', 'Industrial', '90s Style', 'Ethiopian', 'Everyday'].map(mood => (
                        <button
                            key={mood}
                            style={{
                                background: 'none',
                                color: activeMood === mood ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: 600,
                                fontSize: '1rem',
                                borderBottom: activeMood === mood ? '2px solid var(--primary)' : 'none',
                                paddingBottom: '4px',
                                cursor: 'pointer'
                            }}
                            onClick={() => setActiveMood(mood)}
                        >
                            {mood}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2.5rem'
            }}>
                {filtered.length === 0 ? (
                    <div style={{
                        gridColumn: '1 / -1',
                        textAlign: 'center',
                        padding: '4rem 2rem',
                        color: 'var(--text-muted)'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No products found</h3>
                        <p>Try a different search term or clear your filters</p>
                    </div>
                ) : (
                    filtered.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
        </div>
    );
};

export default ProductGrid;
