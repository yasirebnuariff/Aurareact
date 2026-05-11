import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const productsData = [
  { id: 1, name: "Apex Shell Jacket", price: 380, category: "Outerwear", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800" },
  { id: 2, name: "Knit Tech Trouser", price: 245, category: "Bottoms", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800" },
  { id: 3, name: "Modular Cargo Pant", price: 110, category: "Bottoms", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800" },
  { id: 4, name: "Commuter Pack", price: 290, category: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800" },
  { id: 5, name: "Summit Down Vest", price: 320, category: "Outerwear", img: "https://images.unsplash.com/photo-1620935514534-793540d6c05d?q=80&w=800" },
  { id: 6, name: "Kinetic Shorts", price: 95, category: "Bottoms", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800" }
];

const Shop = () => {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [userName, setUserName] = useState("Login");

  // --- Initialize & Scroll Reveal ---
  useEffect(() => {
    // Auth Check
    const isLoggedIn = localStorage.getItem('aura_logged_in') === 'true';
    const userData = JSON.parse(localStorage.getItem('current_user'));
    
    if (!isLoggedIn) {
      navigate('/auth'); // React router navigation
    } else if (userData) {
      setUserName(userData.name || "User");
    }

    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal-up');
      reveals.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
          item.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        setCartCount(cart.reduce((acc, item) => acc + item.quantity, 0));
    };

    updateCartCount();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navigate]);

  const addToCart = (e, product) => {
    e.stopPropagation(); // Card click event trigger aagama eruka
    let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, image: product.img, quantity: 1 });
    }

    localStorage.setItem('aura_cart', JSON.stringify(cart));
    setCartCount(cart.reduce((acc, item) => acc + item.quantity, 0));
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2500);
  };

  const handleLogout = () => {
    localStorage.removeItem('aura_logged_in');
    localStorage.removeItem('current_user');
    navigate('/auth');
  };

  const filteredProducts = productsData
    .filter(p => (activeCat === "All" || p.category === activeCat))
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'low') return a.price - b.price;
      if (sortOrder === 'high') return b.price - a.price;
      return 0;
    });

  return (
    <div className="text-black font-sans overflow-x-hidden bg-white">
      {/* Announcement Bar */}
      <div className="bg-black text-white py-2 text-center text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase px-4">
        FREE SHIPPING ON ALL ARCHIVE ORDERS OVER $150
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex justify-between items-center px-6 md:px-[64px] py-5 md:py-6 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden material-symbols-outlined text-2xl">menu</button>
            <Link to="/" className="text-2xl md:text-3xl font-bold tracking-tighter uppercase">AURA</Link>
          </div>
          
          <div className="hidden md:flex space-x-12 items-center text-[11px] font-bold uppercase tracking-widest">
            <Link to="/" className="hover:text-gray-500 transition-colors">New Arrivals</Link>
            <Link to="/shop" className="border-b-2 border-black pb-1">Shop All</Link>
            <Link to="/" className="hover:text-gray-500 transition-colors">Technical Series</Link>
          </div>

          <div className="flex items-center space-x-5 md:space-x-8">
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="SEARCH ARCHIVE..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-100 border-none rounded-full py-2.5 px-10 text-[10px] font-bold tracking-widest focus:ring-1 focus:ring-black w-40 md:w-56 outline-none"
              />
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-lg text-gray-400 font-light">search</span>
            </div>

            <div className="relative">
              <button onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)} className="flex items-center gap-2 focus:outline-none">
                <span className="material-symbols-outlined text-2xl hover:scale-110 transition-transform">person</span>
                <span className="hidden md:block text-[10px] font-bold uppercase tracking-widest">{userName}</span>
              </button>
              {isUserDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-white border border-gray-100 shadow-xl rounded-lg py-2 z-50">
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-gray-50">
                    Logout
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              <Link to="/cart" className="relative group">
                <span className="material-symbols-outlined text-2xl">shopping_bag</span>
                <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </Link>
              {showNotification && (
                <div className="absolute top-12 right-0 bg-green-500 text-white text-[10px] font-bold py-2 px-4 rounded-full whitespace-nowrap shadow-xl flex items-center gap-2 z-[70]">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  ITEM DEPLOYED
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[60] transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-700 md:hidden p-8`}>
        <div className="flex justify-between items-center mb-16">
          <span className="text-2xl font-bold tracking-tighter uppercase">AURA</span>
          <button onClick={() => setIsMenuOpen(false)} className="material-symbols-outlined text-3xl">close</button>
        </div>
        <div className="flex flex-col space-y-8 text-2xl font-bold uppercase tracking-tighter">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>New Arrivals</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop All</Link>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Technical Series</Link>
          <Link to="/cart" onClick={() => setIsMenuOpen(false)}>My Bag</Link>
        </div>
      </div>

      <main className="max-w-[1440px] mx-auto px-6 md:px-[64px] py-12 md:py-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 reveal-up">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 uppercase leading-none">Archive 01</h1>
            <p className="text-gray-500 max-w-sm text-sm md:text-base font-medium tracking-tight">Precision-engineered essentials for the modern vanguard.</p>
          </div>
          <div className="w-full md:w-auto flex items-center gap-4">
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full md:w-64 appearance-none bg-gray-100 border-none rounded-xl py-4 px-6 text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer outline-none"
            >
              <option value="default">Sort: Release Date</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="w-full lg:w-56 shrink-0 space-y-10 reveal-up">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-gray-400 border-b pb-3">Systems</h3>
              <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-6 pb-4 lg:pb-0 no-scrollbar">
                {['All', 'Outerwear', 'Tops', 'Bottoms'].map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`whitespace-nowrap text-[12px] font-bold uppercase tracking-widest text-left transition-colors ${activeCat === cat ? 'text-black' : 'text-gray-400 hover:text-black'}`}
                  >
                    {cat === 'All' ? 'All Units' : cat === 'Tops' ? 'Performance Tops' : cat === 'Bottoms' ? 'Tech Trousers' : cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map((p, idx) => (
                  <div 
                    key={p.id} 
                    className="product-card group relative reveal-up cursor-pointer" 
                    style={{ transitionDelay: `${idx * 100}ms` }}
                    onClick={() => navigate(`/product/${p.id}`)}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 bg-gray-100">
                      <img 
                        src={p.img} 
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <button 
                          onClick={(e) => addToCart(e, p)}
                          className="w-full bg-black text-white py-4 rounded-2xl font-bold text-[10px] tracking-widest shadow-2xl hover:bg-white hover:text-black transition-all uppercase"
                        >
                          Deploy to Bag — ${p.price}
                        </button>
                      </div>
                    </div>
                    <div className="px-2">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">{p.category}</p>
                        <span className="text-xs font-bold">${p.price}</span>
                      </div>
                      <h3 className="font-bold text-lg tracking-tighter uppercase">{p.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-gray-50 rounded-3xl">
                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">No matching units found.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="py-12 px-6 text-center border-t border-gray-100 mt-20">
        <p className="text-[9px] font-bold tracking-[0.5em] text-gray-400 uppercase">AURA TECHNICAL SYSTEMS — ©2026</p>
      </footer>
    </div>
  );
};

export default Shop;