/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
    // Persistence Keys
    const CART_KEY = 'velo_cart';
    const USER_KEY = 'velo_user';
    const CURRENCY_KEY = 'velo_currency';

    // State
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem(USER_KEY);
        return saved ? JSON.parse(saved) : null;
    });

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem(CART_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    const [wishlist, setWishlist] = useState([]);
    const [activeMood, setActiveMood] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isCartOpen, setIsCartOpen] = useState(false);

    const [currency, setCurrency] = useState(() => {
        return localStorage.getItem(CURRENCY_KEY) || 'USD';
    });

    const currencies = {
        USD: { symbol: '$', rate: 1, label: 'US Dollar' },
        ILS: { symbol: '₪', rate: 3.7, label: 'Israeli Shekel' },
        ETB: { symbol: 'Br', rate: 120, label: 'Ethiopian Birr' },
        EUR: { symbol: '€', rate: 0.92, label: 'Euro' }
    };

    // Persist Changes
    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        localStorage.setItem(CURRENCY_KEY, currency);
    }, [currency]);

    // Expanded Products
    const [products] = useState([
        {
            id: 1,
            name: "Oversized Hoodie",
            price: 45,
            groupPrice: 25,
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
            vibe: "Streetwear",
            rating: 4.8,
            category: "Tops",
            description: "Comfortable oversized hoodie perfect for everyday wear."
        },
        {
            id: 2,
            name: "Linen Blazer",
            price: 65,
            groupPrice: 38,
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
            vibe: "Classy",
            rating: 4.9,
            category: "Jackets",
            description: "Light and breathable blazer for a clean, professional look."
        },
        {
            id: 3,
            name: "Retro Sneakers",
            price: 75,
            groupPrice: 45,
            image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800",
            vibe: "90s Style",
            rating: 4.7,
            category: "Shoes",
            description: "Comfortable sneakers with a cool 90s look. Great for all-day wear."
        },
        {
            id: 4,
            name: "Satin Slip Dress",
            price: 38,
            groupPrice: 22,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
            vibe: "Elegant",
            rating: 4.6,
            category: "Dresses",
            description: "Smooth satin dress that looks great for any occasion."
        },
        {
            id: 5,
            name: "Cargo Pants",
            price: 55,
            groupPrice: 32,
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
            vibe: "Industrial",
            rating: 4.9,
            category: "Bottoms",
            description: "Durable cargo pants with lots of pockets. Perfect for everyday use."
        },
        {
            id: 6,
            name: "Crochet Vest",
            price: 28,
            groupPrice: 15,
            image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800",
            vibe: "Boho",
            rating: 4.5,
            category: "Tops",
            description: "Handmade crochet vest with a vintage vibe. Great for layering."
        },
        {
            id: 7,
            name: "Suede Jacket",
            price: 95,
            groupPrice: 58,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
            vibe: "Classy",
            rating: 4.9,
            category: "Jackets",
            description: "Premium suede jacket in midnight blue. A stylish wardrobe essential."
        },
        {
            id: 8,
            name: "Acid Wash Jeans",
            price: 42,
            groupPrice: 24,
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800",
            vibe: "90s Style",
            rating: 4.8,
            category: "Bottoms",
            description: "Classic 90s acid wash jeans with a modern fit."
        },
        {
            id: 9,
            name: "Chiffon Blouse",
            price: 32,
            groupPrice: 18,
            image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
            vibe: "Elegant",
            rating: 4.7,
            category: "Tops",
            description: "Light and flowy blouse perfect for warm weather."
        },
        {
            id: 10,
            name: "Backpack",
            price: 22,
            groupPrice: 12,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
            vibe: "Everyday",
            rating: 4.7,
            category: "Bags & Luggage",
            description: "Backpack that goes with everything. A must-have accessory."
        },
        {
            id: 11,
            name: "Traditional Habesha Kemis (Women)",
            price: 85,
            groupPrice: 52,
            image: "/ethiopian-clothes/habesha-kemis-women.png",
            vibe: "Ethiopian",
            rating: 4.9,
            category: "Dresses",
            description: "Beautiful traditional Ethiopian dress with intricate embroidery and vibrant colors."
        },
        {
            id: 12,
            name: "Habesha Dress with Tilf (Women)",
            price: 78,
            groupPrice: 48,
            image: "/ethiopian-clothes/habesha-tilf-dress.png",
            vibe: "Ethiopian",
            rating: 4.8,
            category: "Dresses",
            description: "Elegant Ethiopian dress with traditional Tilf border design. Perfect for special occasions."
        },
        {
            id: 13,
            name: "Ethiopian Netela Shawl (Women)",
            price: 35,
            groupPrice: 20,
            image: "/ethiopian-clothes/netela-shawl.png",
            vibe: "Ethiopian",
            rating: 4.7,
            category: "Accessories",
            description: "Traditional handwoven Ethiopian shawl with beautiful patterns. Lightweight and versatile."
        },
        {
            id: 14,
            name: "Men's Habesha Shirt",
            price: 48,
            groupPrice: 28,
            image: "/ethiopian-clothes/mens-habesha-shirt.png",
            vibe: "Ethiopian",
            rating: 4.8,
            category: "Tops",
            description: "Classic Ethiopian men's shirt with traditional embroidery. Comfortable and stylish."
        },
        {
            id: 15,
            name: "Ethiopian Cotton Pants (Men)",
            price: 42,
            groupPrice: 25,
            image: "/ethiopian-clothes/mens-pants.png",
            vibe: "Ethiopian",
            rating: 4.6,
            category: "Bottoms",
            description: "Traditional Ethiopian cotton pants. Breathable and perfect for warm weather."
        }
    ]);

    const convertPrice = (price) => {
        const rate = currencies[currency]?.rate ?? 1;
        const converted = price * rate;
        return Math.round(converted).toLocaleString();
    };

    const getPriceWithSymbol = (price) => {
        const symbol = currencies[currency]?.symbol ?? '$';
        return `${symbol}${convertPrice(price)}`;
    };

    const addToCart = (product, isGroupBuy = false) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id && item.isGroupBuy === isGroupBuy);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id && item.isGroupBuy === isGroupBuy
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1, isGroupBuy }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id, isGroupBuy) => {
        setCart(prev => prev.filter(item => !(item.id === id && item.isGroupBuy === isGroupBuy)));
    };

    const updateQuantity = (id, isGroupBuy, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id && item.isGroupBuy === isGroupBuy) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const cartTotal = cart.reduce((acc, item) => {
        return acc + (item.isGroupBuy ? item.groupPrice : item.price) * item.quantity;
    }, 0);

    const cartSavings = cart.reduce((acc, item) => {
        if (item.isGroupBuy) {
            return acc + (item.price - item.groupPrice) * item.quantity;
        }
        return acc;
    }, 0);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    const toggleWishlist = (productId) => {
        setWishlist(prev => {
            if (prev.includes(productId)) {
                return prev.filter(id => id !== productId);
            }
            return [...prev, productId];
        });
    };

    return (
        <StoreContext.Provider value={{
            products,
            cart,
            wishlist,
            activeMood,
            setActiveMood,
            addToCart,
            removeFromCart,
            updateQuantity,
            cartTotal,
            cartSavings,
            isCartOpen,
            setIsCartOpen,
            user,
            login,
            logout,
            currency,
            setCurrency,
            currencies,
            convertPrice,
            getPriceWithSymbol,
            toggleWishlist,
            searchQuery,
            setSearchQuery
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => useContext(StoreContext);
