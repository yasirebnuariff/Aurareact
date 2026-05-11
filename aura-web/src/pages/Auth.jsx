import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Auth = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);

    // Login States
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPass, setLoginPass] = useState('');
    const [loginErrors, setLoginErrors] = useState({ email: '', pass: '' });

    // Signup States
    const [signupData, setSignupData] = useState({ fname: '', lname: '', email: '', pass: '' });
    const [signupMsg, setSignupMsg] = useState('');

    // --- SIGN UP LOGIC (Original) ---
    const handleSignup = (e) => {
        e.preventDefault();
        let users = JSON.parse(localStorage.getItem('aura_users')) || [];
        
        const exists = users.find(u => u.email === signupData.email);
        if(exists) {
            alert("Account with this email already exists!");
            return;
        }

        users.push({ 
            email: signupData.email, 
            password: signupData.pass, 
            name: signupData.fname 
        });
        localStorage.setItem('aura_users', JSON.stringify(users));

        setSignupMsg("ACCOUNT CREATED. PROCEED TO SIGN IN.");

        setTimeout(() => {
            setIsLogin(true); // Toggle to login
            setSignupMsg('');
            setSignupData({ fname: '', lname: '', email: '', pass: '' });
        }, 1500);
    };

    // --- LOGIN LOGIC (Original) ---
    const handleLogin = (e) => {
        e.preventDefault();
        setLoginErrors({ email: '', pass: '' });

        let users = JSON.parse(localStorage.getItem('aura_users')) || [];
        const userFound = users.find(u => u.email === loginEmail);

        if (!userFound) {
            setLoginErrors(prev => ({ ...prev, email: "Please enter your correct gmail" }));
        } else if (userFound.password !== loginPass) {
            setLoginErrors(prev => ({ ...prev, pass: "Please enter your correct password" }));
        } else {
            localStorage.setItem('aura_logged_in', 'true');
            localStorage.setItem('current_user', JSON.stringify(userFound));
            navigate('/'); // window.location.href = 'index.html'
        }
    };

    return (
        <div className="bg-white text-black font-sans min-h-screen flex flex-col">
            {/* Custom Styles for Animation */}
            <style>{`
                .reveal-up { opacity: 1; transform: translateY(0); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
                .error-shake { animation: shake 0.4s ease-in-out; border-color: #ef4444 !important; }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `}</style>

            <nav className="w-full z-50 bg-white border-b border-gray-100">
                <div className="flex justify-between items-center px-6 md:px-16 py-6 max-w-[1440px] mx-auto">
                    <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">AURA</Link>
                    <Link to="/shop" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">Back to Shop</Link>
                </div>
            </nav>

            <main className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-[400px] reveal-up">
                    
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold tracking-tighter uppercase mb-2">
                            {isLogin ? "Welcome Back" : "Join the Archive"}
                        </h1>
                        <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-medium">
                            {isLogin ? "Enter your credentials to access your archive" : "Create your digital identity to start collecting"}
                        </p>
                    </div>

                    {isLogin ? (
                        /* LOGIN FORM */
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 ml-1">Email / Username</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={loginEmail}
                                    onChange={(e) => setLoginEmail(e.target.value)}
                                    placeholder="your@email.com" 
                                    className={`w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm transition-all focus:bg-white focus:ring-4 focus:ring-gray-100 outline-none ${loginErrors.email ? 'error-shake' : ''}`}
                                />
                                {loginErrors.email && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-2 ml-1">{loginErrors.email}</p>}
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 ml-1">Password</label>
                                <input 
                                    type="password" 
                                    required 
                                    value={loginPass}
                                    onChange={(e) => setLoginPass(e.target.value)}
                                    placeholder="••••••••" 
                                    className={`w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm transition-all focus:bg-white focus:ring-4 focus:ring-gray-100 outline-none ${loginErrors.pass ? 'error-shake' : ''}`}
                                />
                                {loginErrors.pass && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-2 ml-1">{loginErrors.pass}</p>}
                            </div>
                            <button type="submit" className="w-full bg-black text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.2em] hover:bg-gray-800 transition-all uppercase shadow-xl mt-4">
                                Sign In
                            </button>
                        </form>
                    ) : (
                        /* SIGNUP FORM */
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input 
                                    type="text" 
                                    placeholder="First Name" 
                                    required 
                                    value={signupData.fname}
                                    onChange={(e) => setSignupData({...signupData, fname: e.target.value})}
                                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:ring-4 focus:ring-gray-100"
                                />
                                <input 
                                    type="text" 
                                    placeholder="Last Name" 
                                    required 
                                    value={signupData.lname}
                                    onChange={(e) => setSignupData({...signupData, lname: e.target.value})}
                                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:ring-4 focus:ring-gray-100"
                                />
                            </div>
                            <input 
                                type="email" 
                                placeholder="Email" 
                                required 
                                value={signupData.email}
                                onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                                className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:ring-4 focus:ring-gray-100"
                            />
                            <input 
                                type="password" 
                                placeholder="Password" 
                                required 
                                value={signupData.pass}
                                onChange={(e) => setSignupData({...signupData, pass: e.target.value})}
                                className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:ring-4 focus:ring-gray-100"
                            />
                            {signupMsg && <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest mt-2 text-center">{signupMsg}</p>}
                            <button type="submit" className="w-full bg-black text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.2em] uppercase shadow-xl">Create Account</button>
                        </form>
                    )}

                    <div className="mt-8 text-center">
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                            {isLogin ? "New to AURA? " : "Already have an account? "}
                            <button onClick={() => setIsLogin(!isLogin)} className="text-black hover:underline ml-1">
                                {isLogin ? "Create an account" : "Sign In"}
                            </button>
                        </p>
                    </div>

                </div>
            </main>

            <footer className="py-8 border-t border-gray-100 text-center">
                <p className="text-[9px] text-gray-300 uppercase tracking-[0.3em]">&copy; 2026 AURA ARCHIVE. ALL RIGHTS RESERVED.</p>
            </footer>
        </div>
    );
};

export default Auth;