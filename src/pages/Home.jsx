import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';

const Home = () => {
    return (
        <main>
            <Hero />

            <section id="shop" style={{ position: 'relative' }}>
                {/* Aesthetic Background Detail */}
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80%',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.03) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }}></div>

                <ProductGrid />
            </section>

            {/* Footer is now global in App.jsx */}
        </main>
    );
};

export default Home;
