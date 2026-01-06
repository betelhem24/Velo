import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, ArrowLeft, Heart, ShieldCheck, Truck, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductDetailPage = () => {
    const { id } = useParams();
    const { products, addToCart, getPriceWithSymbol } = useStore();

    const productId = Number(id);
    const product = products.find(p => p.id === productId);

    if (!product) return <div style={{ padding: '200px', textAlign: 'center' }}>Product not found</div>;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Join my Squad for ${product.name}!`,
                    text: `Save big on Velo by joining my shopping squad.`,
                    url: window.location.href,
                });
            } catch (err) {
                console.error('Share failed', err);
                // Fallback: try to copy the link to clipboard
                if (navigator.clipboard) {
                    try {
                        await navigator.clipboard.writeText(window.location.href);
                        alert('Link copied to clipboard');
                    } catch (copyErr) {
                        console.error('Copy failed', copyErr);
                        alert('Copy this link to share: ' + window.location.href);
                    }
                } else {
                    alert('Copy this link to share: ' + window.location.href);
                }
            }
        } else {
            if (navigator.clipboard) {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard');
                } catch (copyErr) {
                    console.error('Copy failed', copyErr);
                    alert('Copy this link to share: ' + window.location.href);
                }
            } else {
                alert('Copy this link to share: ' + window.location.href);
            }
        }
    };

    return (
        <div className="container" style={{ padding: '160px 0 100px' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
                <ArrowLeft size={18} /> Back to Trends
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 1fr', gap: '4rem' }}>
                {/* Gallery */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <div className="glass-card" style={{ padding: '1rem', overflow: 'hidden' }}>
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: '100%', borderRadius: '16px', display: 'block' }}
                        />
                    </div>
                </motion.div>

                {/* Info */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                        <span className="premium-gradient" style={{ padding: '0.3rem 0.8rem', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 600 }}>{product.vibe}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{product.category}</span>
                    </div>

                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={18} fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} stroke="#fbbf24" />
                        ))}
                        <span style={{ fontWeight: 700, marginLeft: '0.5rem' }}>{product.rating}</span>
                        <span style={{ color: 'var(--text-muted)', marginLeft: '0.3rem' }}>(120+ Reviews)</span>
                    </div>

                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                        {product.description}
                    </p>

                    <div className="glass-morphism" style={{ padding: '2rem', borderRadius: '24px', marginBottom: '2.5rem', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Squad Price</p>
                                <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{getPriceWithSymbol(product.groupPrice)}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Solo Price</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: 600, textDecoration: 'line-through' }}>{getPriceWithSymbol(product.price)}</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <button
                                onClick={() => addToCart(product, true)}
                                className="primary-btn"
                                style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}
                            >
                                <Users size={20} /> Join Squad
                            </button>
                            <button
                                onClick={() => addToCart(product, false)}
                                className="glass-morphism"
                                style={{ borderRadius: '12px', color: 'white', fontWeight: 600 }}
                            >
                                Buy Solo
                            </button>
                        </div>

                        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--primary)', marginTop: '1rem', fontWeight: 600 }}>
                            🔥 4 Slots left in current squad!
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Truck size={18} /> <span>Free Shipping</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <ShieldCheck size={18} /> <span>100% Authentic</span>
                        </div>
                        <button
                            onClick={handleShare}
                            style={{ background: 'none', color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Share2 size={18} /> Share Deal
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
