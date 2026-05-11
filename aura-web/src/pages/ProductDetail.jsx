import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const ProductDetail = () => {
    const navigate = useNavigate();
    const [currentItem, setCurrentItem] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('M');
    const [mainImg, setMainImg] = useState('');
    const [cartCount, setCartCount] = useState(0);
    const [isAdded, setIsAdded] = useState(false);

    // Related items mock data (Unga original logic)
    const relatedItems = [
        { id: 2, name: "Knit Tech Trouser", price: 245, category: "Bottoms", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400" },
        { id: 4, name: "Commuter Pack", price: 290, category: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400" }
    ];

    useEffect(() => {
        // 1. DYNAMIC LOAD: LocalStorage-la irundhu data-va edukkurom
        const savedData = localStorage.getItem('selectedProduct');
        if (savedData) {
            const product = JSON.parse(savedData);
            setCurrentItem(product);
            setMainImg(product.img);
        } else {
            navigate('/'); // Data illana Home-ku poidum
        }
        updateCartUI();
    }, [navigate]);

    const updateCartUI = () => {
        const cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        setCartCount(cart.length);
    };

    const updateQty = (val) => {
        setQuantity(prev => Math.max(1, prev + val));
    };

    const addToBag = () => {
        if (!currentItem) return;
        let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        
        // Product add panra logic
        cart.push({ 
            ...currentItem, 
            quantity: quantity, 
            size: selectedSize,
            image: currentItem.img // cart page compatibility-ku
        });
        
        localStorage.setItem('aura_cart', JSON.stringify(cart));
        updateCartUI();
        
        // Button animation logic (Unga original style)
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
        
        // Global event for Navbar
        window.dispatchEvent(new Event('storage'));
    };

    if (!currentItem) return null;

    return (
        <div className="bg-white text-black font-sans min-h-screen">
            {/* Custom Styles */}
            <style>{`
                .reveal-up { opacity: 1; transform: translateY(0); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
                .size-btn.active { background: black; color: white; border-color: black; }
                .zoom-container { overflow: hidden; border-radius: 2rem; }
                .zoom-container img { transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
                .zoom-container:hover img { transform: scale(1.05); }
                .thumb-active { border: 2px solid black; opacity: 1 !important; }
            `}</style>

            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="flex justify-between items-center px-6 md:px-16 py-5 max-w-[1440px] mx-auto">
                    <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">AURA</Link>
                    <div className="flex items-center gap-8">
                        <Link to="/shop" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">GO TO SHOP</Link>
                        <Link to="/cart" className="relative group">
                            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
                            <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-[1440px] mx-auto px-6 md:px-16 pt-32 pb-20">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                    
                    {/* LEFT: IMAGES */}
                    <div className="flex-1 reveal-up space-y-6">
                        <div className="zoom-container bg-gray-50 aspect-[3/4] sticky top-32">
                            <img src={mainImg} alt="Product" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex gap-4 justify-center">
                            <img 
                                onClick={() => setMainImg(currentItem.img)} 
                                src={currentItem.img} 
                                className={`w-20 h-24 object-cover rounded-xl cursor-pointer opacity-60 hover:opacity-100 transition-all ${mainImg === currentItem.img ? 'thumb-active' : ''}`} 
                                alt="Thumb 1"
                            />
                            <img 
                                onClick={(e) => setMainImg(e.target.src)} 
                                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400" 
                                className={`w-20 h-24 object-cover rounded-xl cursor-pointer opacity-60 hover:opacity-100 transition-all ${mainImg.includes('photo-1591047139829-d91aecb6caea') ? 'thumb-active' : ''}`}
                                alt="Thumb 2"
                            />
                            <img 
                                onClick={(e) => setMainImg(e.target.src)} 
                                src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400" 
                                className={`w-20 h-24 object-cover rounded-xl cursor-pointer opacity-60 hover:opacity-100 transition-all ${mainImg.includes('photo-1541099649105-f69ad21f3246') ? 'thumb-active' : ''}`}
                                alt="Thumb 3"
                            />
                        </div>
                    </div>

                    {/* RIGHT: DETAILS */}
                    <div className="flex-1 space-y-12 reveal-up" style={{ transitionDelay: '150ms' }}>
                        <div>
                            <nav className="flex gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">
                                <Link to="/shop" className="hover:text-black">Shop</Link> / <span className="text-black">{currentItem.category || 'Unit'}</span>
                            </nav>
                            <div className="flex justify-between items-start">
                                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.9] mb-4">{currentItem.name}</h1>
                                <span className="bg-green-100 text-green-700 text-[8px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">In Stock</span>
                            </div>
                            <p className="text-3xl font-light tracking-tight text-gray-500">${currentItem.price}</p>
                        </div>

                        {/* TECH ICONS */}
                        <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-8 text-center">
                            <div><span className="material-symbols-outlined text-gray-300 mb-2">verified</span><p className="text-[8px] font-bold uppercase tracking-widest">Original</p></div>
                            <div className="border-x border-gray-100"><span className="material-symbols-outlined text-gray-300 mb-2">eco</span><p className="text-[8px] font-bold uppercase tracking-widest">Sustain</p></div>
                            <div><span className="material-symbols-outlined text-gray-300 mb-2">Thunderstorm</span><p className="text-[8px] font-bold uppercase tracking-widest">Tech-Dry</p></div>
                        </div>

                        {/* SELECTIONS */}
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between mb-4"><h3 className="text-[10px] font-bold uppercase tracking-widest">Select Size</h3></div>
                                <div className="flex gap-3">
                                    {['S', 'M', 'L', 'XL'].map(size => (
                                        <button 
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`size-btn flex-1 py-4 border border-gray-200 rounded-2xl text-xs font-bold hover:border-black transition-all ${selectedSize === size ? 'active' : ''}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex items-center border border-gray-200 rounded-3xl px-4">
                                    <button onClick={() => updateQty(-1)} className="material-symbols-outlined p-2 text-gray-400 hover:text-black">remove</button>
                                    <span className="w-12 text-center font-bold text-sm">{quantity}</span>
                                    <button onClick={() => updateQty(1)} className="material-symbols-outlined p-2 text-gray-400 hover:text-black">add</button>
                                </div>
                                <button 
                                    onClick={addToBag} 
                                    style={{ backgroundColor: isAdded ? '#22c55e' : 'black' }}
                                    className="flex-1 text-white py-6 rounded-3xl font-bold text-[11px] tracking-[0.3em] hover:scale-[1.02] active:scale-[0.98] transition-all uppercase shadow-xl flex items-center justify-center gap-4"
                                >
                                    {isAdded ? "DEPLOYED TO BAG" : `Add To Bag — $${currentItem.price * quantity}`}
                                </button>
                            </div>
                        </div>

                        {/* ACCORDIAN */}
                        <div className="space-y-4 pt-4">
                            <details className="group border-b border-gray-100 pb-4" open>
                                <summary className="flex justify-between items-center cursor-pointer list-none">
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Product Description</span>
                                    <span className="material-symbols-outlined text-gray-400 group-open:rotate-180 transition-transform">expand_more</span>
                                </summary>
                                <p className="text-sm text-gray-500 leading-relaxed mt-4">The AURA archive unit is engineered for extreme utility and urban aesthetics. High-performance construction ensures durability in all conditions.</p>
                            </details>
                        </div>
                    </div>
                </div>

                {/* RELATED PRODUCTS */}
                <section className="mt-40 border-t border-gray-100 pt-20">
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-12 text-center text-gray-400">Recommended Units</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {relatedItems.map(p => (
                            <div key={p.id} className="group cursor-pointer">
                                <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-gray-50 mb-4">
                                    <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={p.name} />
                                </div>
                                <p className="text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1">{p.category}</p>
                                <h4 className="text-xs font-bold uppercase tracking-tight">{p.name}</h4>
                                <p className="text-[10px] text-gray-500 mt-1">${p.price}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ProductDetail;