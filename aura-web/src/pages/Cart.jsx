import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [isAuthorizing, setIsAuthorizing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('gpay');
    const [userData, setUserData] = useState(null);

    // 1. Auth Guard & Initial Data Load
    useEffect(() => {
        const isLoggedIn = localStorage.getItem('aura_logged_in') === 'true';
        if (!isLoggedIn) {
            navigate('/auth');
            return;
        }

        const savedCart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        const savedUser = JSON.parse(localStorage.getItem('current_user'));
        setCart(savedCart);
        setUserData(savedUser);
    }, [navigate]);

    const updateCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem('aura_cart', JSON.stringify(newCart));
        // Navbar-la count update aaga global event
        window.dispatchEvent(new Event('storage'));
    };

    const updateQty = (id, delta) => {
        const newCart = cart.map(item => {
            if (item.id === id) {
                return { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) };
            }
            return item;
        });
        updateCart(newCart);
    };

    const removeItem = (id) => {
        const newCart = cart.filter(item => item.id !== id);
        updateCart(newCart);
    };

    const calculateTotal = () => {
        return cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0).toFixed(2);
    };

    const handleConfirmOrder = (e) => {
        e.preventDefault();
        setIsAuthorizing(true);
        
        // Unga original 2.5s delay logic
        setTimeout(() => {
            setIsAuthorizing(false);
            setIsCheckoutOpen(false);
            setIsSuccessOpen(true);
            
            // Clear cart
            updateCart([]);
        }, 2500);
    };

    return (
        <div className="bg-white text-black font-sans min-h-screen">
            {/* Nav Section (Simplified for Cart) */}
            <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="flex justify-between items-center px-6 md:px-16 py-5 max-w-[1440px] mx-auto">
                    <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">AURA</Link>
                    <div className="flex items-center gap-4">
                        <span className="hidden md:block text-[10px] font-bold uppercase tracking-widest">{userData?.name}</span>
                        <Link to="/shop" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black">Continue Shopping</Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 md:py-20">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-12 uppercase leading-none">Your Bag</h1>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* LEFT: CART ITEMS */}
                    <div className="flex-1">
                        {cart.length === 0 ? (
                            <div className="text-center py-20 bg-gray-50 rounded-3xl">
                                <span className="material-symbols-outlined text-5xl text-gray-300 mb-4 font-light">shopping_bag</span>
                                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-6">Your archive is currently empty.</p>
                                <Link to="/shop" className="inline-block bg-black text-white px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em]">Start Exploring</Link>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                {cart.map((item, index) => (
                                    <div key={`${item.id}-${index}`} className="flex gap-6 md:gap-8 pb-8 border-b border-gray-100">
                                        <div className="w-24 h-32 md:w-32 md:h-40 shrink-0 bg-gray-100 rounded-2xl overflow-hidden">
                                            <img src={item.image || item.img} className="w-full h-full object-cover" alt={item.name} />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">{item.category || 'Archive Series'}</p>
                                                    <h3 className="font-bold text-lg md:text-xl uppercase tracking-tighter">{item.name}</h3>
                                                    {item.size && <p className="text-[9px] font-bold text-gray-500 mt-1">SIZE: {item.size}</p>}
                                                </div>
                                                <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-black">
                                                    <span className="material-symbols-outlined text-xl">close</span>
                                                </button>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center border border-gray-200 rounded-xl px-2">
                                                    <button onClick={() => updateQty(item.id, -1)} className="p-2 hover:opacity-50 text-sm">-</button>
                                                    <span className="w-8 text-center text-xs font-bold">{item.quantity || 1}</span>
                                                    <button onClick={() => updateQty(item.id, 1)} className="p-2 hover:opacity-50 text-sm">+</button>
                                                </div>
                                                <span className="font-bold text-sm">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* RIGHT: SUMMARY */}
                    <aside className="w-full lg:w-96">
                        <div className="bg-gray-50 rounded-3xl p-8 sticky top-32 border border-gray-100">
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 border-b pb-4 text-gray-400">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-sm"><span className="text-gray-400">Subtotal</span><span className="font-bold">${calculateTotal()}</span></div>
                                <div className="flex justify-between text-sm"><span className="text-gray-400">Shipping</span><span className="font-bold text-green-600">FREE</span></div>
                            </div>
                            <div className="flex justify-between border-t border-gray-200 pt-6 mb-8">
                                <span className="text-xs font-bold uppercase tracking-widest">Total</span>
                                <span className="text-2xl font-bold">${calculateTotal()}</span>
                            </div>

                            <button 
                                disabled={cart.length === 0}
                                onClick={() => setIsCheckoutOpen(true)}
                                className={`w-full bg-black text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.2em] hover:bg-gray-800 transition-all uppercase mb-4 shadow-xl ${cart.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                Proceed to Checkout
                            </button>
                            <p className="text-[9px] text-gray-400 text-center uppercase tracking-widest">Secure Checkout Powered by AURA</p>
                        </div>
                    </aside>
                </div>
            </main>

            {/* CHECKOUT MODAL */}
            {isCheckoutOpen && (
                <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white p-6 md:p-10 rounded-[32px] max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold uppercase tracking-tighter">Shipping Details</h2>
                            <button onClick={() => setIsCheckoutOpen(false)} className="material-symbols-outlined text-gray-400 hover:text-black">close</button>
                        </div>
                        <form onSubmit={handleConfirmOrder} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input required placeholder="FIRST NAME" className="bg-gray-50 border-none rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none focus:ring-1 focus:ring-black" />
                                <input required placeholder="LAST NAME" className="bg-gray-50 border-none rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none focus:ring-1 focus:ring-black" />
                            </div>
                            <input required type="email" placeholder="EMAIL ADDRESS" className="w-full bg-gray-50 border-none rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none focus:ring-1 focus:ring-black" />
                            <input required type="text" placeholder="SHIPPING ADDRESS" className="w-full bg-gray-50 border-none rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none focus:ring-1 focus:ring-black" />
                            
                            <div className="pt-6 border-t border-gray-100">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-gray-400">Payment Method</h3>
                                <div className="space-y-3">
                                    {['gpay', 'card', 'cod'].map(method => (
                                        <label key={method} className="block cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="payment" 
                                                className="hidden" 
                                                checked={paymentMethod === method} 
                                                onChange={() => setPaymentMethod(method)} 
                                            />
                                            <div className={`border p-4 rounded-xl flex items-center justify-between transition-all ${paymentMethod === method ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-100'}`}>
                                                <span className="text-[10px] font-bold uppercase tracking-widest">
                                                    {method === 'gpay' ? 'Google Pay' : method === 'card' ? 'Credit / Debit Card' : 'Cash on Delivery'}
                                                </span>
                                                {paymentMethod === method && <div className="w-2 h-2 rounded-full bg-black"></div>}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="space-y-4 pt-2 bg-gray-50/50 p-4 rounded-2xl border border-dashed border-gray-200">
                                    <input placeholder="CARD NUMBER" className="w-full bg-white border border-gray-100 rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input placeholder="MM/YY" className="bg-white border border-gray-100 rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none" />
                                        <input placeholder="CVV" className="bg-white border border-gray-100 rounded-xl p-4 text-[11px] font-bold tracking-widest uppercase outline-none" />
                                    </div>
                                </div>
                            )}

                            <button 
                                type="submit" 
                                disabled={isAuthorizing}
                                className="w-full bg-black text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.2em] uppercase mt-6 hover:bg-gray-800 transition-all flex items-center justify-center"
                            >
                                {isAuthorizing ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-3"></div>
                                        AUTHORIZING...
                                    </>
                                ) : "Pay Now"}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* SUCCESS MODAL */}
            {isSuccessOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white p-10 rounded-[32px] max-w-sm w-full text-center">
                        <span className="material-symbols-outlined text-6xl text-green-500 mb-4">check_circle</span>
                        <h2 className="text-2xl font-bold uppercase tracking-tighter mb-2">Order Confirmed</h2>
                        <p className="text-gray-500 text-sm mb-8 uppercase tracking-widest font-medium">Your gear is being prepared for deployment.</p>
                        <button onClick={() => navigate('/')} className="w-full bg-black text-white py-4 rounded-2xl font-bold text-[10px] tracking-widest uppercase">Continue Shopping</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;