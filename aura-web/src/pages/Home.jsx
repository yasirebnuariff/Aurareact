import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    // --- UNGA ORIGINAL PRODUCTS DATA ---
    const products = [
        { id: 1, name: "Vanguard Parka v.01", price: 280, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800" },
        { id: 2, name: "Technical Shell Layer", price: 195, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800" },
        { id: 3, name: "Modular Cargo Pant", price: 160, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800" },
        { id: 4, name: "Thermal Grid Base", price: 85, img: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800" },
        { id: 5, name: "Summit Down Vest", price: 320, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800" },
        { id: 6, name: "Commuter Pack 20L", price: 145, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800" }
    ];

    // --- UNGA ORIGINAL SCRIPT LOGIC (Endha Maathramum Illama) ---
    useEffect(() => {
        // Reveal animation logic
        const reveal = () => {
            const items = document.querySelectorAll('.reveal');
            items.forEach(item => {
                const itemTop = item.getBoundingClientRect().top;
                if (itemTop < window.innerHeight - 80) item.classList.add('active');
            });
        };

        window.addEventListener('scroll', reveal);
        reveal(); // Initial check
        updateGlobalCart();

        return () => window.removeEventListener('scroll', reveal);
    }, []);

    const updateGlobalCart = () => {
        const cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(totalItems);
    };

    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, image: product.img });
        }
        
        localStorage.setItem('aura_cart', JSON.stringify(cart));
        updateGlobalCart();
        
        // Notify other components (Navbar) that cart changed
        window.dispatchEvent(new Event('storage'));
        alert("ADDED TO BAG");
    };

    const goToDetail = (productId) => {
        const product = products.find(p => p.id === productId);
        localStorage.setItem('selectedProduct', JSON.stringify(product));
        navigate(`/product/${productId}`);
    };

    const subscribe = (e) => {
        e.preventDefault();
        const msg = document.getElementById('subMsg');
        msg.classList.remove('hidden');
        e.target.reset();
        setTimeout(() => { msg.classList.add('hidden'); }, 4000);
    };

    return (
        
        <div className="text-primary font-sans overflow-x-hidden">
            {/* Main Content (Appadiyae HTML la irundhu) */}
            <Navbar></Navbar>
            <main>
                {/* HERO SECTION */}
                <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden bg-gray-200 hero-container group">
                    <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000" 
                         className="absolute inset-0 w-full h-full object-cover hero-image-zoom brightness-75 md:brightness-90 transition-transform duration-[1.5s] group-hover:scale-105" alt="Hero" />
                    <div className="relative z-10 text-center px-6 max-w-4xl">
                        <p className="text-white text-[10px] md:text-[11px] font-bold tracking-[0.5em] mb-4 md:mb-6 uppercase reveal">// NEW PERSPECTIVE</p>
                        <h1 className="text-white text-5xl md:text-9xl font-bold tracking-tighter mb-8 md:mb-10 leading-tight reveal">TECHNICAL<br />ESSENCE.</h1>
                        <div className="reveal">
                            <button onClick={() => navigate('/shop')} className="inline-block bg-white text-black px-10 md:px-14 py-4 md:py-5 rounded-full font-bold text-[10px] md:text-[11px] tracking-widest hover:bg-black hover:text-white transition-all shadow-2xl uppercase">
                                EXPLORE COLLECTION
                            </button>
                        </div>
                    </div>
                </section>

                {/* NEW ARRIVALS */}
                <section id="new-arrivals" className="max-w-[1440px] mx-auto px-6 md:px-16 py-20 md:py-32">
                    <div className="text-center mb-16 reveal">
                        <p className="text-secondary text-[10px] font-bold tracking-[0.4em] uppercase mb-4">Latest Drops</p>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">New Arrivals</h2>
                        <div className="w-12 h-[2px] bg-black mx-auto"></div>
                    </div>

                    <div id="featured-grid" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-3 gap-4 md:gap-8">
                        {products.map((p) => (
                            <div key={p.id} className="product-card reveal active">
                                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-4 group">
                                    <button onClick={() => goToDetail(p.id)} className="w-full h-full">
                                        <img src={p.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </button>
                                    <div className="product-action absolute bottom-4 left-4 right-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                        <button onClick={() => addToCart(p)} className="w-full bg-white/90 backdrop-blur text-black py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">Quick Add</button>
                                    </div>
                                </div>
                                <button onClick={() => goToDetail(p.id)} className="text-left w-full">
                                    <h3 className="text-xs md:text-sm font-bold uppercase tracking-tighter">{p.name}</h3>
                                    <p className="text-secondary text-xs mt-1">${p.price.toFixed(2)}</p>
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* TECHNICAL SERIES */}
                <section id="technical-series" className="bg-gray-50 py-20 md:py-32 border-y border-gray-100">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-16">
                        <div className="flex flex-col md:flex-row items-center gap-12 reveal">
                            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-2xl bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200" 
                                     className="w-full h-[500px] md:h-[650px] object-cover hover:scale-105 transition-transform duration-1000" 
                                     alt="Technical Fashion Look" />
                            </div>
                            <div className="w-full md:w-1/2 space-y-6">
                                <span className="text-[10px] font-bold tracking-[0.4em] text-secondary uppercase">// TECHNICAL SERIES </span>
                                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-tight">Advanced Performance <br /> Systems.</h2>
                                <p className="text-secondary text-sm md:text-base leading-relaxed max-w-md">
                                    Exploring the intersection of high-utility functionality and avant-garde aesthetic. Engineered for the modern explorer.
                                </p>
                                <div className="pt-4">
                                    <button onClick={() => navigate('/shop')} className="inline-block bg-black text-white px-10 py-4 rounded-full font-bold text-[10px] tracking-widest hover:bg-gray-800 transition-all uppercase">
                                        View Technical Drops
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* THE ARCHIVE */}
                <section id="the-archive" className="bg-white py-20 md:py-32">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-16">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 uppercase reveal">The Archive</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
                            <div onClick={() => navigate('/shop')} className="group cursor-pointer reveal">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-5 bg-gray-100">
                                    <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                </div>
                                <h3 className="text-lg md:text-xl font-semibold mb-1 uppercase">Outerwear</h3>
                            </div>
                            <div onClick={() => navigate('/shop')} className="group cursor-pointer reveal">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-5 bg-gray-100">
                                    <img src="https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                </div>
                                <h3 className="text-lg md:text-xl font-semibold mb-1 uppercase">Modulars</h3>
                            </div>
                            <div onClick={() => navigate('/shop')} className="group cursor-pointer reveal">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-5 bg-gray-100">
                                    <img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                </div>
                                <h3 className="text-lg md:text-xl font-semibold mb-1 uppercase">Accessories</h3>
                            </div>
                        </div>
                    </div>
                </section>

                {/* NEWSLETTER */}
                <section className="bg-black py-24 md:py-32">
                    <div className="max-w-[800px] mx-auto px-6 text-center text-white">
                        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 reveal uppercase">Join the Network.</h2>
                        <form onSubmit={subscribe} className="flex flex-col md:flex-row justify-center items-center gap-4 reveal">
                            <input type="email" required placeholder="EMAIL@DOMAIN.COM" className="bg-white/10 border-none rounded-full px-8 py-4 w-full md:w-96 text-[10px] font-bold tracking-widest uppercase text-white outline-none" />
                            <button type="submit" class="bg-white text-black px-10 py-4 rounded-full font-bold text-[10px] tracking-widest hover:bg-gray-200 transition-all uppercase">SUBSCRIBE</button>
                        </form>
                        <p id="subMsg" className="mt-8 text-[9px] font-bold text-white tracking-[0.4em] hidden uppercase">SIGNAL ESTABLISHED.</p>
                    </div>
                </section>
            </main>

            <footer className="py-12 px-6 text-center border-t border-gray-100">
                <p className="text-[9px] font-bold tracking-[0.5em] text-gray-400 uppercase">AURA TECHNICAL SYSTEMS — ©2026</p>
            </footer>
        </div>
    );
};

export default Home;