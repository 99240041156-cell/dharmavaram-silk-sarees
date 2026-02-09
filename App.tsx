import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, ShoppingBag, Menu, X, User as UserIcon, LogOut, Info, 
  Package, HelpCircle, ChevronLeft, ChevronRight, ChevronDown, 
  CheckCircle, Landmark, BadgeCheck, PenTool, ShieldCheck, Home 
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { MarqueeRow } from './components/MarqueeRow';
import { ALL_PRODUCTS } from './constants';
import { Product, CartItem, User, Address } from './types';
import { supabase } from './supabaseClient'; // Make sure this path is correct!
import { MyOrdersPage } from './MyOrdersPage';
import { AdminPage } from './AdminPage';
// --- Components defined in App for simplicity due to file limits ---

const Navbar: React.FC<{ 
  cartCount: number; 
  user: User | null; 
  onLogout: () => void; 
  toggleSidebar: () => void; 
}> = ({ cartCount, user, onLogout, toggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-md shadow-md z-50 border-b border-royal-gold/30">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-2 hover:bg-stone-100 rounded-lg lg:hidden">
            <Menu className="text-royal-deep" />
          </button>
          <div 
            onClick={() => navigate('/')} 
            className="cursor-pointer font-display font-bold text-2xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 via-red-700 to-purple-800"
          >
            Dharmavaram
          </div>
        </div>

        {/* Search - Desktop */}
        <div className="hidden md:flex items-center bg-stone-100 rounded-full px-4 py-2 w-1/3 border border-stone-200 focus-within:border-royal-gold focus-within:ring-1 focus-within:ring-royal-gold transition-all">
          <Search size={18} className="text-stone-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search for silk sarees..." 
            className="bg-transparent border-none outline-none w-full text-stone-700 placeholder-stone-400"
          />
        </div>
        {/* Auth Buttons Section */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* 1. My Orders Button (Visible to all logged-in users) */}
              <button 
                onClick={() => navigate('/orders')}
                className="hidden md:block font-display font-bold text-royal-deep hover:text-royal-gold transition-colors mr-2"
              >
                My Orders
              </button>
              
              {/* 2. ADMIN Button (Visible ONLY to YOU) */}
              {/* Make sure your email inside these quotes matches EXACTLY */}
              {user.email === 'madhubalaji0112@gmail.com'  && (
                <button 
                  onClick={() => navigate('/admin')}
                  className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-red-700 shadow-md mr-4"
                >
                  ADMIN PANEL
                </button>
              )}

              {/* 3. User Name & Logout */}
              <span className="hidden sm:block font-serif text-royal-deep">
                Namaste, {user.user_metadata.full_name || "Madhu"}
              </span>
              <button onClick={onLogout} className="text-stone-500 hover:text-royal-red">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            /* Guest Buttons (Login/Register) */
            <div className="flex gap-2 text-sm font-semibold">
              <button onClick={() => navigate('/login')} className="px-4 py-2 rounded-full text-royal-deep hover:bg-stone-100">
                Login
              </button>
              <button onClick={() => navigate('/register')} className="px-4 py-2 rounded-full bg-royal-red text-white">
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  
  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  const links = [
    { icon: Info, label: 'About Us', path: '/help' }, // Linking to Help/About
    { icon: Package, label: 'My Orders', path: '/orders' },
    { icon: UserIcon, label: 'Profile', path: '/profile' },
    { icon: HelpCircle, label: 'Help Center', path: '/help' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            {...({
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              onClick: onClose
            } as any)}
            className="fixed inset-0 bg-black/50 z-[60]"
          />
          <motion.div 
            {...({
              initial: { x: '-100%' },
              animate: { x: 0 },
              exit: { x: '-100%' },
              transition: { type: 'spring', damping: 25, stiffness: 200 }
            } as any)}
            className="fixed top-0 left-0 h-full w-80 bg-white z-[70] shadow-2xl overflow-y-auto"
          >
            <div className="p-6 border-b border-stone-200 flex justify-between items-center bg-royal-silk">
              <h2 className="font-display text-xl text-royal-red font-bold">Menu</h2>
              <button onClick={onClose} className="p-1 hover:bg-stone-200 rounded">
                <X className="text-stone-600" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {links.map((link) => (
                <button 
                  key={link.label} 
                  onClick={() => handleNavigation(link.path)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-royal-silk rounded-xl text-stone-700 hover:text-royal-red transition"
                >
                  <link.icon size={20} />
                  <span className="font-serif text-lg">{link.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CartFab: React.FC<{ count: number; onClick: () => void }> = ({ count, onClick }) => (
  <button 
    onClick={onClick}
    className="fixed bottom-6 right-6 w-16 h-16 bg-royal-gold text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40 border-4 border-white"
  >
    <ShoppingBag size={28} />
    {count > 0 && (
      <span className="absolute -top-1 -right-1 bg-royal-red text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
        {count}
      </span>
    )}
  </button>
);

const HeritageSection: React.FC = () => {
  return (
    <div className="bg-royal-deep text-royal-silk py-16 px-4 border-t-8 border-royal-gold relative overflow-hidden">
      {/* Decorative Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl text-royal-gold mb-6">Our Royal Heritage</h2>
          <div className="h-1 w-32 bg-royal-gold mx-auto rounded-full"></div>
          <p className="mt-4 font-serif text-stone-300 max-w-2xl mx-auto text-lg italic">
            Preserving the timeless art of handloom weaving for generations to come.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-royal-gold/50 transition duration-300 text-center group">
            <div className="bg-royal-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-gold/30 transition">
              <Landmark size={32} className="text-royal-gold" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-white">The Legacy</h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Weaving excellence since the 19th century. Dharmavaram is world-renowned for its rich silk sarees and cultural significance.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-royal-gold/50 transition duration-300 text-center group">
            <div className="bg-royal-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-gold/30 transition">
              <BadgeCheck size={32} className="text-royal-gold" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-white">Silk Mark Certified</h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              We guarantee 100% pure natural silk. Every saree comes with the Silk Mark Organization of India certification.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-royal-gold/50 transition duration-300 text-center group">
            <div className="bg-royal-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-gold/30 transition">
              <PenTool size={32} className="text-royal-gold" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-white">Master Craftsmanship</h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Intricate 'Zari' work hand-woven by master weavers. Each saree takes 4-8 days of dedicated craftsmanship.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-royal-gold/50 transition duration-300 text-center group">
            <div className="bg-royal-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-gold/30 transition">
              <ShieldCheck size={32} className="text-royal-gold" />
            </div>
            <h3 className="font-display text-xl font-bold mb-3 text-white">Customer Promise</h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Secure shipping worldwide and a rigorous 3-point quality check before every dispatch to ensure perfection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- New Pages ---

const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const orders = [
    { id: 'ORD-2023-001', date: 'Oct 24, 2023', items: 'Kanchi Pattu Royal (Red)', status: 'Delivered', total: 13500 },
    { id: 'ORD-2023-009', date: 'Nov 02, 2023', items: 'Pochampally Ikat (Blue)', status: 'Shipped', total: 15000 },
    { id: 'ORD-2023-015', date: 'Dec 15, 2023', items: 'Dharmavaram Wedding Silk', status: 'Processing', total: 24000 },
  ];

  return (
    <div className="pt-28 px-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-100 rounded-full">
          <ChevronLeft className="text-stone-600" />
        </button>
        <h2 className="font-display text-3xl text-royal-deep">My Orders</h2>
      </div>

      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white p-6 rounded-xl shadow-md border border-stone-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">Order ID</span>
                <h3 className="text-lg font-bold text-stone-800">{order.id}</h3>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">Date</span>
                <p className="text-stone-600 font-serif">{order.date}</p>
              </div>
            </div>
            <div className="py-4 border-t border-b border-stone-100 mb-4">
              <p className="text-stone-700"><span className="font-bold">Item:</span> {order.items}</p>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {order.status === 'Delivered' ? <CheckCircle size={18} className="text-green-600" /> : <Package size={18} className="text-royal-gold" />}
                <span className={`font-bold ${order.status === 'Delivered' ? 'text-green-600' : 'text-royal-gold'}`}>{order.status}</span>
              </div>
              <p className="font-display text-xl text-royal-deep">₹{order.total.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
         <button onClick={() => navigate('/')} className="text-royal-gold hover:text-royal-red font-bold underline decoration-2 underline-offset-4">Back to Shopping</button>
      </div>
    </div>
  );
};

const ProfilePage: React.FC<{ user: User | null }> = ({ user }) => {
  const navigate = useNavigate();
  // Mock fallback data if user is guest
  const displayUser = user || { name: 'Guest User', phone: '+91 98765 43210', email: 'guest@example.com' };

  return (
    <div className="pt-28 px-4 max-w-2xl mx-auto min-h-screen">
       <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-100 rounded-full">
          <ChevronLeft className="text-stone-600" />
        </button>
        <h2 className="font-display text-3xl text-royal-deep">My Profile</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-royal-gold/20">
        <div className="bg-royal-deep h-32 relative">
          <div className="absolute -bottom-12 left-8">
            <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
              <div className="w-full h-full bg-stone-200 rounded-full flex items-center justify-center text-stone-400">
                <UserIcon size={40} />
              </div>
            </div>
          </div>
        </div>
        <div className="pt-16 pb-8 px-8">
          <h3 className="font-display text-2xl text-stone-800 mb-1">{displayUser.name}</h3>
          <p className="text-stone-500 font-serif italic mb-6">Silk Enthusiast</p>

          <div className="space-y-6">
            <div className="group">
              <label className="text-xs font-bold text-royal-gold uppercase tracking-wider block mb-1">Mobile Number</label>
              <div className="text-lg text-stone-700 border-b border-stone-200 pb-2 group-hover:border-royal-gold transition-colors">
                {displayUser.phone || displayUser.user_metadata?.mobile || 'Not provided'}
              </div>
            </div>
            <div className="group">
              <label className="text-xs font-bold text-royal-gold uppercase tracking-wider block mb-1">Email Address</label>
              <div className="text-lg text-stone-700 border-b border-stone-200 pb-2 group-hover:border-royal-gold transition-colors">
                {displayUser.email || 'Not provided'}
              </div>
            </div>
             <div className="group">
              <label className="text-xs font-bold text-royal-gold uppercase tracking-wider block mb-1">Default Place</label>
              <div className="text-lg text-stone-700 border-b border-stone-200 pb-2 group-hover:border-royal-gold transition-colors">
                {displayUser.user_metadata?.place || "Dharmavaram, Andhra Pradesh"}
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-stone-100 text-stone-600 py-3 rounded-lg font-bold hover:bg-stone-200 transition">Edit Profile</button>
            <button onClick={() => navigate('/')} className="flex-1 bg-royal-gold text-white py-3 rounded-lg font-bold hover:bg-amber-600 transition">Back to Home</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const HelpPage: React.FC = () => {
  const navigate = useNavigate();
  const faqs = [
    { q: "How do I identify pure silk?", a: "Look for the Silk Mark tag. Authentic silk has a natural sheen and soft texture compared to synthetic variants." },
    { q: "What is your return policy?", a: "We accept returns within 7 days for manufacturing defects. The saree must be unused with the tag intact." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 20 countries. Shipping charges vary by location." },
    { q: "How to maintain Kanchi Pattu?", a: "Dry clean only. Store in a muslin cloth and change folds every 3 months to prevent tearing at creases." }
  ];

  return (
    <div className="pt-28 px-4 max-w-3xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-100 rounded-full">
          <ChevronLeft className="text-stone-600" />
        </button>
        <h2 className="font-display text-3xl text-royal-deep">Help Center</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <summary className="flex justify-between items-center p-6 cursor-pointer bg-stone-50 hover:bg-white transition-colors">
              <span className="font-bold text-lg text-stone-800">{faq.q}</span>
              <ChevronDown className="transform group-open:rotate-180 transition-transform text-royal-gold" />
            </summary>
            <div className="p-6 pt-0 text-stone-600 font-serif leading-relaxed border-t border-stone-100">
              <br/>
              {faq.a}
            </div>
          </details>
        ))}
      </div>

      <div className="mt-12 bg-royal-silk p-8 rounded-xl text-center border border-royal-gold/30">
        <h3 className="font-display text-xl text-royal-deep mb-2">Still need help?</h3>
        <p className="text-stone-600 mb-6">Our weavers and support team are here for you.</p>
        <button className="bg-royal-deep text-white px-8 py-3 rounded-full font-bold hover:bg-rose-950 transition shadow-lg">
          Contact Support
        </button>
      </div>
    </div>
  );
};

// --- Pages (Existing) ---

// Make sure to import useEffect and useState
// import { useEffect, useState } from 'react';

const HomePage: React.FC<{ onAddToCart: (product: any) => void }> = ({ onAddToCart }) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]); // This holds our live data

  // 1. Fetch products when the page loads
  useEffect(() => {
    fetchProducts();
  }, []);

  // --- PASTE THIS NEW CODE ---
  const fetchProducts = async () => {
    let { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) {
      console.error(error);
    } else {
      let productList = data || [];

      // THE MAGIC FIX: If list is short, duplicate items to make the train longer
      while (productList.length > 0 && productList.length < 10) {
        productList = [...productList, ...productList];
      }

      setProducts(productList);
    }
  };
  // ---------------------------

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section (Keep your existing Hero code here) */}
      <section className="relative h-[80vh] bg-royal-deep text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1610189012906-47027653760f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl mb-6 animate-fade-in">The Royal Weave</h1>
          <p className="font-serif text-xl md:text-2xl mb-8 text-stone-200 max-w-2xl mx-auto">Where every thread tells a story of heritage, culture, and timeless beauty.</p>
          
        </div>
      </section>

      {/* Marquee Section (Your Product List) */}
      <div className="py-12 overflow-hidden bg-stone-100">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl text-royal-deep">Royal Collection</h2>
          <div className="w-24 h-1 bg-royal-gold mx-auto mt-4"></div>
        </div>

        {/* If no products in DB yet, show a message */}
        {products.length === 0 ? (
           <div className="text-center text-stone-500">
             No sarees added yet. Go to Admin Panel to add one!
           </div>
        ) : (
           /* Pass the LIVE products to your MarqueeRow */
           <MarqueeRow 
            products={products} // Use the new variable!
            direction="left"
            speed={1}
            onAddToCart={onAddToCart} title={''}           />
        )}
      </div>
      
      {/* Heritage Section (Keep your existing Heritage code here) */}
    </div>
  );
};

// --- MODIFIED CARTPAGE TO ACCEPT USER PROP ---
const CartPage: React.FC<{ cart: CartItem[]; onCheckout: () => void; user: User | null }> = ({ cart, onCheckout, user }) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // New: A variable to control if the popup is open or closed
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // New: This function runs when the user clicks "Confirm Order" in the modal
  const handleFinalCheckout = async (formData: any) => {
    
    // We can just use the prop 'user' here, but fetching fresh is also fine.
    // Let's use the prop if available, or fetch as fallback
    let userId = user?.id;

    if (!userId) {
       const { data: { user: freshUser } } = await supabase.auth.getUser();
       userId = freshUser?.id;
    }

    // 2. Send everything to Supabase
    const { error } = await supabase.from('orders').insert({
      user_id: userId, 
      customer_name: formData.fullName,
      total_amount: total,
      items: cart, // This sends all the sarees in the cart
      status: 'Pending',
      shipping_address: `${formData.address}, ${formData.city}, ${formData.state} - Mobile: ${formData.mobile}`
    });

    if (error) {
      alert("Order Failed: " + error.message);
    } else {
      alert("Order Placed Successfully!");
      setIsCheckoutOpen(false); // Close the popup
      onCheckout(); // Clear the cart in the parent
      navigate('/'); // Go home
    }
  };

  return (
    <div className="pt-28 px-4 max-w-4xl mx-auto min-h-screen">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-8 border-b border-stone-300 pb-4">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-100 rounded-full md:hidden">
          <ChevronLeft className="text-stone-600" />
        </button>
        <h2 className="font-display text-3xl text-royal-deep">Your Shopping Cart</h2>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 text-stone-500 font-serif">
          Your cart is empty. <br /> Discover our royal collection.
          <br />
          <button onClick={() => navigate('/')} className="mt-6 text-royal-gold font-bold underline">Start Shopping</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="md:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-stone-100">
                <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-md" />
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg text-royal-deep">{item.name}</h3>
                  <p className="text-sm text-stone-500 italic mb-2">{item.specialty}</p>
                  <p className="font-serif text-royal-gold font-bold">₹{item.price.toLocaleString()}</p>
                  <p className="text-xs text-stone-400 mt-2">Quantity: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary & Checkout Button */}
          <div className="bg-white p-6 rounded-xl shadow-md h-fit border border-royal-gold/20">
            <h3 className="font-display font-bold text-xl mb-4 text-royal-deep">Order Summary</h3>
            <div className="flex justify-between mb-2 text-stone-600">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-royal-deep border-t pt-4 mt-4">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            
            {/* Triggers the Modal */}
            <button 
              onClick={() => setIsCheckoutOpen(true)} 
              className="w-full bg-royal-gold text-royal-deep font-bold py-3 rounded-lg hover:bg-white transition-colors mt-6 border-2 border-royal-gold"
            >
              Place Order
            </button>
          </div>
        </div>
      )}

      {/* The Modal Component is used here - Now passing USER */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        onSubmit={handleFinalCheckout} 
        user={user}
      />
    </div>
  );
};

// --- MODIFIED CHECKOUT MODAL TO PRE-FILL DATA & HIGH VISIBILITY INPUTS ---
const CheckoutModal: React.FC<{ isOpen: boolean; onClose: () => void; onSubmit: (data: any) => void; user: User | null }> = ({ isOpen, onClose, onSubmit, user }) => {
  if (!isOpen) return null;

  // 1. This keeps track of what the user types
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: ''
  });

  // NEW: Effect to Autofill data when modal opens or user changes
  useEffect(() => {
    if (isOpen && user) {
      // The user object contains 'user_metadata' from Supabase Auth
      // We map those fields to our form
      setFormData({
        fullName: user.user_metadata?.full_name || '',
        mobile: user.user_metadata?.mobile || '',
        email: user.email || '',
        city: user.user_metadata?.place || '', // Mapping 'Place' to 'City'
        address: '', // User usually doesn't provide full street address during registration
        state: 'Andhra Pradesh' // Default, or leave empty
      });
    }
  }, [isOpen, user]);

  // 2. This updates the variables as you type (making it editable)
  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Stop page reload
    onSubmit(formData); // Send the data back to CartPage
  };

  const inputClass = "w-full p-3 bg-white text-stone-900 border border-stone-300 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none placeholder-stone-400";
  const smallInputClass = "p-3 bg-white text-stone-900 border border-stone-300 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none placeholder-stone-400";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
        <div className="bg-royal-deep p-4 flex justify-between items-center text-white">
          <h3 className="font-display text-xl">Checkout</h3>
          <button onClick={onClose} className="text-2xl hover:text-royal-gold transition-colors">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {user && <p className="text-sm text-green-600 font-bold mb-2">✓ Details auto-filled from your profile</p>}
          
          <input required name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className={inputClass} />
          <div className="grid grid-cols-2 gap-4">
            <input required name="mobile" placeholder="Mobile Number" type="tel" value={formData.mobile} onChange={handleChange} className={smallInputClass} />
            <input required name="email" placeholder="Email" type="email" value={formData.email} onChange={handleChange} className={smallInputClass} />
          </div>
          <div className="space-y-2 mt-2">
            <p className="font-bold text-sm text-stone-500 uppercase">Shipping Address</p>
            <input required name="address" placeholder="Street / House No" value={formData.address} onChange={handleChange} className={inputClass} />
            <div className="grid grid-cols-2 gap-4">
              <input required name="city" placeholder="City" value={formData.city} onChange={handleChange} className={smallInputClass} />
              <input required name="state" placeholder="State" value={formData.state} onChange={handleChange} className={smallInputClass} />
            </div>
          </div>
          <button type="submit" className="w-full bg-royal-gold text-royal-deep py-3 rounded-lg font-bold hover:bg-white transition-colors border-2 border-royal-gold">
            Confirm Order
          </button>
        </form>
      </div>
    </div>
  );
};

const LoginPage: React.FC<{ onLogin: (u: User) => void }> = ({ onLogin }) => {
  const navigate = useNavigate();
  
  // 1. Variables for Email & Password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 2. The Login Logic
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Ask Supabase: "Does this user exist?"
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      alert("Login Failed: " + error.message);
    } else {
      // Success! Get the user's name from the metadata we saved earlier
      const userName = data.user.user_metadata.full_name || "Valued Customer";
      
      alert("Welcome back, " + userName + "!");
      
      // Update the app state to show they are logged in
     // Pass the Email and Metadata to the App
      onLogin({ 
        name: userName, 
        email: email, 
        user_metadata: data.user.user_metadata 
      });
      navigate('/'); // Go to Home Page
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center p-4 bg-royal-silk">
      <div className="bg-royal-deep p-8 rounded-2xl shadow-xl w-full max-w-md border-2 border-royal-gold">
        <h2 className="font-display text-3xl text-center text-royal-gold mb-2">Welcome Back</h2>
        <p className="text-center text-stone-300 mb-8 font-serif italic">The royal collection awaits you</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-royal-gold text-sm font-bold mb-1 block">Email Address</label>
            <input 
              required 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
            />
          </div>

          <div>
            <label className="text-royal-gold text-sm font-bold mb-1 block">Password</label>
            <input 
              required 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-royal-gold text-royal-deep py-3 rounded-lg font-bold hover:bg-white transition-colors"
          >
            {loading ? 'Verifying...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <button onClick={() => navigate('/register')} className="block w-full text-sm text-royal-gold hover:underline">
            Don't have an account? Register here
          </button>
          <button onClick={() => navigate('/')} className="block w-full text-xs text-stone-400 hover:text-white">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
const RegisterPage: React.FC<{ onLogin: (u: User) => void }> = ({ onLogin }) => {
  const navigate = useNavigate();
  
  // 1. Variables to hold user data
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [place, setPlace] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Added Password!
  const [loading, setLoading] = useState(false);

  // 2. The connection to Supabase
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // This sends Email & Password to Supabase Auth
    // AND sends the Name, Age, Place, Mobile as "metadata" (Extra details)
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: fullName,
          age: age,
          place: place,
          mobile: mobile
        }
      }
    });

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Registration Successful! Please check your email to confirm.");
      onLogin({ 
        name: fullName || "New User",
        email: email,
        user_metadata: { full_name: fullName, mobile, place }
      });
      navigate('/');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center p-4 bg-royal-silk">
      <div className="bg-royal-deep p-8 rounded-2xl shadow-xl w-full max-w-md border-2 border-royal-gold">
        <h2 className="font-display text-3xl text-center text-royal-gold mb-2">Join the Family</h2>
        <p className="text-center text-stone-300 mb-8 font-serif italic">Experience the heritage of silk</p>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <input 
            required 
            placeholder="Full Name" 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
          />
          <div className="flex gap-4">
            <input 
              required 
              placeholder="Age" 
              type="number" 
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-1/3 p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
            />
             <input 
              required 
              placeholder="Place/City" 
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className="w-2/3 p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
            />
          </div>
          <input 
            required 
            placeholder="Mobile Number" 
            type="tel" 
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
          />
          <input 
            required 
            placeholder="Email" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
          />
          {/* I added this Password field for you! */}
          <input 
            required 
            placeholder="Create Password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-white text-stone-900 rounded-lg focus:ring-2 focus:ring-royal-gold outline-none" 
          />

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-royal-gold text-royal-deep py-3 rounded-lg font-bold hover:bg-white transition-colors"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={() => navigate('/')} className="flex items-center justify-center w-full gap-2 text-stone-300 hover:text-royal-gold transition-colors">
            <ChevronLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Logic ---

const AppContent: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  // Removed isCheckoutOpen state here to fix the double-modal loop bug
  const navigate = useNavigate();
  // --- PASTE THIS STARTING AT LINE 841 ---
  useEffect(() => {
    // 1. Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          name: session.user.user_metadata.full_name,
          email: session.user.email, 
          user_metadata: session.user.user_metadata
        });
      }
    });

    // 2. Listen for login/logout
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          name: session.user.user_metadata.full_name,
          email: session.user.email,
          user_metadata: session.user.user_metadata
        });
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);
  // ----------------------------------------
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Optional: Show toast here
  };

  const handleLogout = () => setUser(null);

  // Removed handleCheckoutSuccess from here, logic moved fully to CartPage

  return (
    <div className="font-sans text-stone-800 bg-stone-50 min-h-screen">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        user={user} 
        onLogout={handleLogout}
        toggleSidebar={() => setSidebarOpen(true)}
      />
      
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <Routes>
        <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
        {/* Pass simplified onCheckout (just clear cart) to CartPage. CartPage handles the modal logic. */}
        <Route path="/cart" element={<CartPage cart={cart} onCheckout={() => setCart([])} user={user} />} />
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route path="/register" element={<RegisterPage onLogin={setUser} />} />
        <Route path="/orders" element={<MyOrdersPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/profile" element={<ProfilePage user={user} />} />
        <Route path="/help" element={<HelpPage />} />
      </Routes>

      <CartFab count={cart.reduce((a, b) => a + b.quantity, 0)} onClick={() => navigate('/cart')} />
      
      {/* Removed the duplicate CheckoutModal that was causing the loop */}
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}