import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    // Original logic to update cart count
    const updateGlobalCart = () => {
        const cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(totalItems);
    };

    useEffect(() => {
        updateGlobalCart();
        // Listen for changes in cart (from Home or Product pages)
        window.addEventListener('storage', updateGlobalCart);
        return () => window.removeEventListener('storage', updateGlobalCart);
    }, []);

    // Original Toggle Menu Logic
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (!isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('aura_logged_in');
        localStorage.removeItem('current_user');
        window.location.reload();
    };

    const userData = JSON.parse(localStorage.getItem('current_user'));

    return (
        <>
            {/* TOP BANNER - Original HTML */}
            <div className="bg-black text-white py-2 text-center overflow-hidden">
                <p className="text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase whitespace-nowrap px-4">
                    GLOBAL ARCHIVE DEPLOYMENT: SERIES 01 AVAILABLE NOW — FREE SHIPPING ON ORDERS ABOVE $50
                </p>
            </div>

            {/* NAVBAR - Original HTML */}
            <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="flex justify-between items-center px-6 md:px-16 py-5 md:py-6 max-w-[1440px] mx-auto">
                    <div className="flex items-center gap-4">
                        <button onClick={toggleMenu} className="md:hidden material-symbols-outlined text-2xl">menu</button>
                        <Link to="/" className="text-2xl md:text-3xl font-bold tracking-tighter uppercase">AURA</Link>
                    </div>
                    
                    <div className="hidden md:flex space-x-12 items-center text-[11px] font-bold uppercase tracking-widest">
                        <a href="#new-arrivals" className="hover:text-secondary transition-colors">New Arrivals</a>
                        <Link to="/shop" className="hover:text-secondary transition-colors">Shop All</Link>
                        <a href="#technical-series" className="hover:text-secondary transition-colors">Fashions</a>
                    </div>

                    <div className="flex items-center space-x-5 md:space-x-8">
                        <Link to="/shop" className="material-symbols-outlined text-2xl hover:scale-110 transition-transform text-black hidden sm:block">search</Link>
                        
                        <div className="relative group flex items-center gap-2">
                            <button onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)} id="user-btn" className="flex items-center gap-2 focus:outline-none">
                                <span className="material-symbols-outlined text-2xl hover:scale-110 transition-transform text-black">person</span>
                                <span id="user-display-name" className="hidden md:block text-[10px] font-bold uppercase tracking-widest">
                                    {userData ? userData.name : "Login"}
                                </span>
                            </button>
                            
                            {/* Original Logout Dropdown Logic */}
                            {isUserDropdownOpen && userData && (
                                <div id="user-dropdown" className="absolute top-full right-0 mt-2 w-32 bg-white border border-gray-100 shadow-xl rounded-lg py-2 z-50 block">
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-gray-50 transition-colors">
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>

                        <Link to="/cart" className="relative group" id="cart-btn">
                            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
                            <span id="cart-count" className="absolute -top-2 -right-2 bg-black text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* MOBILE MENU - Original HTML */}
            <div id="mobile-menu" className={`fixed inset-0 bg-white z-[60] transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-700 md:hidden p-8`}>
                <div className="flex justify-between items-center mb-16">
                    <span className="text-2xl font-bold tracking-tighter uppercase">AURA</span>
                    <button onClick={toggleMenu} className="material-symbols-outlined text-3xl">close</button>
                </div>
                <div className="flex flex-col space-y-8 text-2xl font-bold uppercase tracking-tighter">
                    <Link to="/" onClick={toggleMenu}>New Arrivals</Link>
                    <Link to="/shop" onClick={toggleMenu}>Shop All</Link>
                    <Link to="/cart" onClick={toggleMenu}>My Bag</Link>
                </div>
            </div>
        </>
    );
};

export default Navbar;