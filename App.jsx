import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { productDatabase } from './data';
import Chatbot from './Chatbot';
import './App.css';

// Custom hook removed in favor of framer-motion whileInView

const categories = [
  { name: 'Mobiles', icon: '/icon_mobile.png' },
  { name: 'AC', icon: '/icon_ac.png' },
  { name: 'TV & Audio', icon: '/icon_tv.svg' },
  { name: 'Refrigerators', icon: '/icon_fridge.svg' },
  { name: 'Home Appliances', icon: '/icon_appliance.svg' },
  { name: 'Furniture', icon: '/icon_furniture.svg' },
];

const promoCards = [
  { title: 'Moderno Collection', img: '/modern_sofa_1778266394557.png', query: 'Moderno' },
  { title: 'Dynasty Series', img: '/modern_sofa_1778266394557.png', query: 'Dynasty' },
  { title: 'Goodwood Classics', img: '/dining_table_1778266465726.png', query: 'Goodwood' },
  { title: 'Elite Recliners', img: '/premium_bed_1778266478318.png', query: 'Elite' },
];

const rooms = [
  { name: 'Bedroom', img: '/premium_bed_1778266478318.png' },
  { name: 'Living Room', img: '/modern_sofa_1778266394557.png' },
  { name: 'Dining Room', img: '/dining_table_1778266465726.png' },
  { name: 'Office Space', img: '/modern_sofa_1778266394557.png' },
  { name: 'Balcony', img: '/dining_table_1778266465726.png' },
  { name: 'Dressing Room', img: '/premium_bed_1778266478318.png' },
];

// Removed static products array, using productDatabase from data.js

// Real Darling Retail Showrooms in Tamil Nadu
const mockStores = [
  { id: 'DR-CHN-01', name: 'Darling Retail - Tambaram', address: 'GST Road, Near Railway Station, Tambaram, Chennai', city: 'Chennai', district: 'Chennai', pincode: '600045', distance: '1.2 km', hours: 'Open • Closes 9:30 PM', phone: '044-22261234', inStock: true },
  { id: 'DR-CHN-02', name: 'Darling Retail - Ambattur', address: 'MTH Road, Ambattur OT, Chennai', city: 'Chennai', district: 'Chennai', pincode: '600053', distance: '3.5 km', hours: 'Open • Closes 9:30 PM', phone: '044-26385678', inStock: false },
  { id: 'DR-CHN-03', name: 'Darling Retail - Madhavaram', address: 'GNT Road, Madhavaram, Chennai', city: 'Chennai', district: 'Chennai', pincode: '600060', distance: '8.1 km', hours: 'Open • Closes 9:30 PM', phone: '044-25539012', inStock: true },
  { id: 'DR-VLR-01', name: 'Darling Retail - Vellore Main', address: 'Anna Salai, Near Old Bus Stand, Vellore', city: 'Vellore', district: 'Vellore', pincode: '632004', distance: '2.5 km', hours: 'Open • Closes 10:00 PM', phone: '0416-2221122', inStock: true },
  { id: 'DR-VLR-02', name: 'Darling Retail - Sathuvachari', address: 'Phase 1, Sathuvachari, Vellore', city: 'Vellore', district: 'Vellore', pincode: '632009', distance: '4.2 km', hours: 'Open • Closes 9:00 PM', phone: '0416-2253456', inStock: true },
  { id: 'DR-CBE-01', name: 'Darling Retail - Kuniyamuthur', address: 'Palakkad Main Road, Kuniyamuthur, Coimbatore', city: 'Coimbatore', district: 'Coimbatore', pincode: '641008', distance: '5.0 km', hours: 'Open • Closes 9:30 PM', phone: '0422-2252345', inStock: true },
  { id: 'DR-CBE-02', name: 'Darling Retail - Pollachi', address: 'New Scheme Road, Pollachi, Coimbatore District', city: 'Pollachi', district: 'Coimbatore', pincode: '642001', distance: '45 km', hours: 'Open • Closes 9:00 PM', phone: '04259-224455', inStock: false },
  { id: 'DR-SLM-01', name: 'Darling Retail - Salem Main', address: 'Omalur Main Road, Swarnapuri, Salem', city: 'Salem', district: 'Salem', pincode: '636004', distance: '3.0 km', hours: 'Open • Closes 9:30 PM', phone: '0427-2445566', inStock: true },
  { id: 'DR-TRY-01', name: 'Darling Retail - Trichy', address: 'Thillai Nagar Main Road, Trichy', city: 'Trichy', district: 'Trichy', pincode: '620018', distance: '2.8 km', hours: 'Open • Closes 9:30 PM', phone: '0431-2741122', inStock: true },
  { id: 'DR-MDU-01', name: 'Darling Retail - Madurai', address: 'Bypass Road, SS Colony, Madurai', city: 'Madurai', district: 'Madurai', pincode: '625016', distance: '4.1 km', hours: 'Open • Closes 9:30 PM', phone: '0452-2334455', inStock: true },
  { id: 'DR-KPM-01', name: 'Darling Retail - Kanchipuram', address: 'Gandhi Road, Kanchipuram', city: 'Kanchipuram', district: 'Kanchipuram', pincode: '631501', distance: '1.5 km', hours: 'Open • Closes 9:00 PM', phone: '044-27223344', inStock: true },
  { id: 'DR-HSR-01', name: 'Darling Retail - Hosur', address: 'Bagalur Road, Hosur, Krishnagiri District', city: 'Hosur', district: 'Krishnagiri', pincode: '635109', distance: '2.2 km', hours: 'Open • Closes 9:30 PM', phone: '04344-221122', inStock: true },
  { id: 'DR-NKL-01', name: 'Darling Retail - Namakkal', address: 'Paramathi Road, Namakkal', city: 'Namakkal', district: 'Namakkal', pincode: '637001', distance: '1.8 km', hours: 'Open • Closes 9:00 PM', phone: '04286-223344', inStock: false },
  { id: 'DR-CUD-01', name: 'Darling Retail - Cuddalore', address: 'Imperial Road, Thirupapuliyur, Cuddalore', city: 'Cuddalore', district: 'Cuddalore', pincode: '607002', distance: '3.1 km', hours: 'Open • Closes 9:00 PM', phone: '04142-231122', inStock: true },
  { id: 'DR-VPM-01', name: 'Darling Retail - Villupuram', address: 'Nehruji Road, Villupuram', city: 'Villupuram', district: 'Villupuram', pincode: '605602', distance: '2.4 km', hours: 'Open • Closes 9:30 PM', phone: '04146-224455', inStock: true }
];

function App() {
  const [showStore, setShowStore] = useState(false);
  const [view, setView] = useState('home'); // 'home', 'category', 'search', 'cart', 'login', 'checkout'
  const [selectedCategory, setSelectedCategory] = useState('Furniture');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('darlingOrders')) || []);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('darlingUser')) || null);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [checkoutStep, setCheckoutStep] = useState('address'); // 'address', 'payment', 'processing', 'success'
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [wishlist, setWishlist] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Store Locator State
  const [showStoreLocator, setShowStoreLocator] = useState(false);
  const [locatorPincode, setLocatorPincode] = useState('');
  const [locatorLoading, setLocatorLoading] = useState(false);
  const [locatorSearched, setLocatorSearched] = useState(false);
  const [filteredStores, setFilteredStores] = useState([]);
  const [reservationCode, setReservationCode] = useState(null);
  
  // New E-commerce Features State
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [userOtpInput, setUserOtpInput] = useState('');
  const [otpActionData, setOtpActionData] = useState(null); // stores what action to perform after OTP
  
  const [recentlyViewed, setRecentlyViewed] = useState(JSON.parse(localStorage.getItem('darlingRecentlyViewed')) || []);
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  
  const [deliveryPincode, setDeliveryPincode] = useState('');
  const [deliveryEstimateMsg, setDeliveryEstimateMsg] = useState(null);
  
  const [filterBrand, setFilterBrand] = useState('All');
  const [isScrolled, setIsScrolled] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  
  // New Ultra-Premium Features
  const [isHaggling, setIsHaggling] = useState(false);
  const [haggleProduct, setHaggleProduct] = useState(null);
  const [userOffer, setUserOffer] = useState('');
  const [haggleChat, setHaggleChat] = useState([]);
  const [currentBotAsk, setCurrentBotAsk] = useState(0);
  const [minAcceptablePrice, setMinAcceptablePrice] = useState(0);
  const [swipeIndex, setSwipeIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState('');
  
  // Next-Gen Premium Features
  const [isGift, setIsGift] = useState(false);
  const [giftMsg, setGiftMsg] = useState('');
  const [deliverySlot, setDeliverySlot] = useState('');
  const [customColor, setCustomColor] = useState(0);
  const [emiDownPayment, setEmiDownPayment] = useState(20);
  const [fomoMsg, setFomoMsg] = useState(null);

  const [loginForm, setLoginForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    addressType: 'Home',
    password: ''
  });
  
  const [checkoutFormError, setCheckoutFormError] = useState('');

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target.tagName.toLowerCase() === 'button' || target.closest('button') || target.tagName.toLowerCase() === 'a' || target.closest('.product-card')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Load Confetti Script
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    document.head.appendChild(script);

    // FOMO Simulator
    const fomoNames = ['Rahul from Chennai', 'Priya from Mumbai', 'Amit from Delhi', 'Sarah from Bangalore', 'Vikram from Pune'];
    const fomoItems = ['just bought a Sony Bravia TV! 🔥', 'is looking at the LG Refrigerator 👀', 'just saved ₹5,000 on a new Sofa! 💰', 'added a washing machine to their wishlist ❤️'];
    
    const interval = setInterval(() => {
       const randomName = fomoNames[Math.floor(Math.random() * fomoNames.length)];
       const randomItem = fomoItems[Math.floor(Math.random() * fomoItems.length)];
       setFomoMsg(`${randomName} ${randomItem}`);
       setTimeout(() => setFomoMsg(null), 5000);
    }, 20000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    }
  }, []);

  const getProcessedProducts = (productsList) => {
    let result = [...productsList];
    if (filterBrand !== 'All') {
      result = result.filter(p => p.brand === filterBrand);
    }
    if (sortBy === 'price-low') {
      result.sort((a, b) => parseInt(a.price.replace(/\D/g,'')) - parseInt(b.price.replace(/\D/g,'')));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => parseInt(b.price.replace(/\D/g,'')) - parseInt(a.price.replace(/\D/g,'')));
    }
    return result;
  };

  const handleZoomMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width * 100;
    const y = (e.clientY - top) / height * 100;
    e.currentTarget.querySelector('img').style.transformOrigin = `${x}% ${y}%`;
  };

  useEffect(() => {
    window.history.replaceState({ view: 'home' }, '', '/');
    const handlePopState = (e) => {
      if (e.state && e.state.view) {
        setView(e.state.view);
      } else {
        setView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newView) => {
    setView(newView);
    window.history.pushState({ view: newView }, '', `/#${newView}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerOtpFlow = (actionData) => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setOtpActionData(actionData);
    setUserOtpInput('');
    setShowOtpModal(true);
    showToast(`Demo Mode: Simulated OTP Sent - ${code}`);
  };

  const finalizeOrder = (actionData) => {
    if (actionData.type === 'DELIVERY') {
      const subtotal = getCartTotal();
      const gst = Math.round(subtotal * 0.18);
      const finalTotal = subtotal + gst - discountAmount;
      
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 3);

      const newOrder = { 
        id: 'DAR-' + Math.floor(Math.random() * 90000 + 10000), 
        items: [...cart], 
        subtotal,
        gst,
        discount: discountAmount,
        total: finalTotal,
        orderDate: new Date().toLocaleString(),
        deliveryDate: deliveryDate.toDateString(),
        status: 'Order Confirmed',
        addressType: user?.addressType || 'Home',
        type: 'Delivery'
      };
      const updatedOrders = [newOrder, ...orders];
      localStorage.setItem('darlingOrders', JSON.stringify(updatedOrders));
      setOrders(updatedOrders);
      setCart([]);
      setDiscountAmount(0);
      setPromoCode('');
      setCheckoutStep('success');
    } else if (actionData.type === 'STORE_PICKUP') {
      const newOrder = {
        id: 'DAR-' + Math.floor(Math.random() * 90000 + 10000),
        items: [actionData.product],
        subtotal: parseInt(actionData.product.price.replace(/\D/g,'')),
        gst: Math.round(parseInt(actionData.product.price.replace(/\D/g,'')) * 0.18),
        discount: 0,
        total: parseInt(actionData.product.price.replace(/\D/g,'')),
        orderDate: new Date().toLocaleString(),
        deliveryDate: 'Today (Ready in 2 Hours)',
        status: `Awaiting Pickup at ${actionData.store.name}`,
        addressType: 'Store Pickup',
        type: 'Pickup'
      };
      const updatedOrders = [newOrder, ...orders];
      localStorage.setItem('darlingOrders', JSON.stringify(updatedOrders));
      setOrders(updatedOrders);
      setReservationCode(newOrder.id);
    }
  };

  const placeOrder = () => {
    triggerOtpFlow({ type: 'DELIVERY' });
  };

  const getProductDetails = (product) => {
    return {
      description: `Experience the latest technology with the ${product.name} from ${product.brand}. Designed for ultimate performance and reliability, this product is a top choice for consumers seeking quality and durability. Upgrade your lifestyle with Darling Retail's assured guarantee.`,
      features: [
        "1 Year Comprehensive Manufacturer Warranty",
        "Free Fast Delivery and Expert Installation",
        "Easy 7-day Replacement Guarantee",
        "Cash on Delivery & EMI Options Available"
      ],
      photos: [
        product.img,
        '/media__1778265408056.png',
        '/media__1778266641529.png'
      ]
    };
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setActiveImage(0);
    setDeliveryEstimateMsg(null);
    setDeliveryPincode('');
    
    // Add to Recently Viewed
    const updatedRecent = [product, ...recentlyViewed.filter(p => p.name !== product.name)].slice(0, 10);
    setRecentlyViewed(updatedRecent);
    localStorage.setItem('darlingRecentlyViewed', JSON.stringify(updatedRecent));
    
    navigateTo('product');
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    showToast(`Added ${product.name} to cart!`);
  };

  const buyNow = (product) => {
    addToCart(product);
    if (isLoggedIn) {
      setCheckoutStep('address');
      navigateTo('checkout');
    } else {
      navigateTo('login');
    }
  };

  const toggleWishlist = (product, e) => {
    if (e) e.stopPropagation();
    if (wishlist.find(p => p.id === product.id || p.name === product.name)) {
      setWishlist(wishlist.filter(p => p.id !== product.id && p.name !== product.name));
      showToast(`Removed from Wishlist`);
    } else {
      setWishlist([...wishlist, product]);
      showToast(`Added to Wishlist!`);
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => { setToastMsg(null); }, 3000);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const num = item.negotiatedPrice ? item.negotiatedPrice : parseInt(item.price.replace('₹', '').replace(/,/g, ''));
      return total + (isNaN(num) ? 0 : num) * (item.qty || 1);
    }, 0);
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'DARLING10') {
      const subtotal = getCartTotal();
      setDiscountAmount(Math.round(subtotal * 0.10));
      showToast('Promo Code Applied! 10% Off');
    } else if (promoCode.toUpperCase() === 'NEGOTIATE') {
       const subtotal = getCartTotal();
       setDiscountAmount(Math.round(subtotal * 0.15));
       showToast('AI Negotiated Discount Applied! 15% Off');
    } else {
      setDiscountAmount(0);
      showToast('Invalid Promo Code');
    }
  };

  const getDeliveryEstimate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  // Haggle Logic
  const startHaggle = (product) => {
    const actualPrice = parseInt(product.price.replace('₹', '').replace(/,/g, ''));
    setHaggleProduct(product);
    setCurrentBotAsk(actualPrice);
    
    // Shop owner limits: Max 15% discount or minimum minus 5000, whichever is higher
    const absoluteMin = Math.max(actualPrice * 0.85, actualPrice - 5000);
    setMinAcceptablePrice(absoluteMin);
    
    setIsHaggling(true);
    setHaggleChat([{ sender: 'bot', text: `Hi! I see you're interested in the ${product.name} listed at ₹${actualPrice.toLocaleString('en-IN')}. What's your best offer?` }]);
  };

  const submitOffer = () => {
    const offer = parseInt(userOffer);
    if(isNaN(offer) || offer <= 0) return;
    
    const newChat = [...haggleChat, { sender: 'user', text: `I'll give you ₹${offer.toLocaleString('en-IN')} for it.` }];
    setHaggleChat(newChat);
    setUserOffer('');
    
    setTimeout(() => {
      if (offer >= currentBotAsk) {
         setHaggleChat(prev => [...prev, { sender: 'bot', text: `Deal! ₹${offer.toLocaleString('en-IN')} it is. Adding it to your cart now at the agreed price!` }]);
         setTimeout(() => {
           setIsHaggling(false);
           // Directly add to cart with the new negotiated price
           const negotiatedProduct = { ...haggleProduct, negotiatedPrice: offer, originalPrice: currentBotAsk };
           addToCart(negotiatedProduct);
           setIsCartOpen(true);
         }, 2500);
         return;
      }

      if (offer < minAcceptablePrice) {
         if (currentBotAsk <= minAcceptablePrice + 500) {
            setHaggleChat(prev => [...prev, { sender: 'bot', text: `I told you, ₹${Math.round(minAcceptablePrice).toLocaleString('en-IN')} is my absolute bottom line. I literally cannot go lower.` }]);
         } else {
            const drop = Math.floor(Math.random() * 1000) + 1000; // Drop by 1000 to 2000
            const newAsk = Math.max(currentBotAsk - drop, minAcceptablePrice);
            setCurrentBotAsk(newAsk);
            setHaggleChat(prev => [...prev, { sender: 'bot', text: `₹${offer.toLocaleString('en-IN')} is way too low! I'd be making a loss. But I want your business. I can drop it to ₹${Math.round(newAsk).toLocaleString('en-IN')}. How about that?` }]);
         }
      } else {
         // Offer is >= minAcceptablePrice but < currentBotAsk
         const drop = Math.floor(Math.random() * 1000) + 1000; // Drop by 1000 to 2000
         const newAsk = Math.max(currentBotAsk - drop, offer);
         
         if (newAsk <= offer) {
             setHaggleChat(prev => [...prev, { sender: 'bot', text: `You're a tough negotiator. Alright, deal at ₹${offer.toLocaleString('en-IN')}! Adding to your cart.` }]);
             setTimeout(() => {
               setIsHaggling(false);
               const negotiatedProduct = { ...haggleProduct, negotiatedPrice: offer, originalPrice: currentBotAsk };
               addToCart(negotiatedProduct);
               setIsCartOpen(true);
             }, 2500);
         } else {
             setCurrentBotAsk(newAsk);
             setHaggleChat(prev => [...prev, { sender: 'bot', text: `That's a fair offer, but I still need to make a profit. I can meet you at ₹${Math.round(newAsk).toLocaleString('en-IN')}. Deal?` }]);
         }
      }
    }, 1000);
  };

  // Swipe Logic
  const handleSwipe = (direction) => {
    setSwipeDirection(direction);
    if (direction === 'right') {
       toggleWishlist(allProducts[swipeIndex]);
       showToast(`Added ${allProducts[swipeIndex].name} to Wishlist! ❤️`);
    } else {
       showToast(`Passed on ${allProducts[swipeIndex].name} ❌`);
    }
    
    setTimeout(() => {
       setSwipeIndex(prev => (prev + 1) % allProducts.length);
       setSwipeDirection('');
    }, 300);
  };

  const allProducts = Object.values(productDatabase).flat();
  const suggestions = searchQuery.trim() !== '' && view !== 'search'
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearch = (queryOverride) => {
    const query = typeof queryOverride === 'string' ? queryOverride : searchQuery;
    if (query.trim() === '') return;
    
    // Filter products
    const results = allProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.brand.toLowerCase().includes(query.toLowerCase())
    );
    
    if (typeof queryOverride === 'string') {
      setSearchQuery(queryOverride);
    }
    
    setSearchResults(results);
    navigateTo('search');
  };

  const handleCategorySelect = (categoryName) => {
    let targetCategory = categoryName;
    if (categoryName === 'Washers' || categoryName === 'Kitchen Appliances') targetCategory = 'Home Appliances';
    
    if (productDatabase[targetCategory]) {
      setSelectedCategory(targetCategory);
      navigateTo('category');
    }
  };

  const goHome = (e) => {
    if (e) e.preventDefault();
    navigateTo('home');
  };

  const toggleCompare = (product, e) => {
    e.stopPropagation();
    if (compareList.some(p => p.name === product.name)) {
      setCompareList(compareList.filter(p => p.name !== product.name));
    } else {
      if (compareList.length >= 3) {
        showToast('You can only compare up to 3 items');
        return;
      }
      setCompareList([...compareList, product]);
    }
  };

  const renderRecentlyViewed = () => {
    if (!recentlyViewed || recentlyViewed.length === 0) return null;
    return (
      <div style={{ marginTop: '4rem', marginBottom: '2rem' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0, fontSize: '1.5rem' }}>👁️ Recently Viewed</h2>
        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          {recentlyViewed.map((product, idx) => (
            <div key={idx} style={{ minWidth: '200px', background: 'var(--card-bg)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => openProduct(product)}>
              <img src={product.img} alt={product.name} style={{ width: '100%', height: '120px', objectFit: 'contain', marginBottom: '0.5rem' }} />
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h4>
              <div style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>{product.price}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      <div 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`} 
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
      {!showStore ? (
        <motion.div 
          key="landing"
          className="landing-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <div className="video-background-container">
            <iframe
              src="https://www.youtube.com/embed/hz6-8RVUUhQ?autoplay=1&mute=1&controls=0&loop=1&playlist=hz6-8RVUUhQ&playsinline=1&modestbranding=1"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Background Video"
            ></iframe>
            <div className="video-overlay"></div>
          </div>

          <div className="landing-content">
            <motion.img 
              layoutId="main-logo"
              src="/logo.png" 
              alt="Darling Retail Logo" 
              style={{ height: '120px', marginBottom: '1rem', objectFit: 'contain' }}
            />
            <h1 className="landing-title">Darling Retail</h1>
            <p className="landing-brands">
              Samsung | Apple | OnePlus | Vivo | Daikin | LG | Goodwood | Moderno | Elite
            </p>
            <p className="landing-branches">
              Vellore &bull; Chennai &bull; Madurai &bull; Salem &bull; Pondicherry
            </p>
            <button className="landing-shop-btn" onClick={() => setShowStore(true)}>
              Shop Now
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key="store"
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Navbar */}
          <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
              {/* Row 1: Logo + Search + Hamburger */}
              <div className="nav-top-row">
                <div className="logo" style={{ cursor: 'pointer' }} onClick={goHome}>
                  <motion.img 
                    layoutId="main-logo"
                    src="/logo.png" 
                    alt="Darling Retail" 
                    style={{ height: '40px', objectFit: 'contain' }} 
                  />
                  <span style={{ display: 'none' }}>Darling Retail</span>
                </div>
                <div className="search-bar">
                  <input 
                    type="text" 
                    placeholder="Search for products, brands and more" 
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (view === 'search') setView('home');
                    }}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
                  />
                  <button className="search-btn" onClick={() => handleSearch()}>🔍</button>
                  <AnimatePresence>
                    {suggestions.length > 0 && (
                      <motion.div 
                        className="search-dropdown"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {suggestions.map((item, idx) => (
                          <div 
                            key={idx} 
                            className="search-suggestion"
                            onClick={() => handleSearch(item.name)}
                          >
                            <img src={item.img} alt="" />
                            <span>{item.name}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {/* Desktop nav actions */}
                <div className="nav-actions nav-actions-desktop">
                  <button className="nav-action-btn" onClick={() => setDarkMode(!darkMode)}>
                    <span>{darkMode ? '☀️' : '🌙'}</span>
                    Theme
                  </button>
                  <button className="nav-action-btn" onClick={() => navigateTo('wishlist')}>
                    <span>❤️</span>
                    Wishlist {wishlist.length > 0 && <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '5px' }}>{wishlist.length}</span>}
                  </button>
                  <button className="nav-action-btn" onClick={() => { navigateTo('trackOrder'); }}>
                    <span>📦</span>
                    Track Order
                  </button>
                  <button className="nav-action-btn" onClick={() => isLoggedIn ? navigateTo('profile') : navigateTo('login')}>
                    <span>👤</span>
                    {isLoggedIn ? 'Profile' : 'Account'}
                  </button>
                  <button className="nav-action-btn" onClick={() => setIsCartOpen(true)}>
                    <span>🛒</span>
                    Cart {cart.length > 0 && <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '5px' }}>{cart.length}</span>}
                  </button>
                </div>
                {/* Hamburger (mobile only) */}
                <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                  {isMobileMenuOpen ? '✕' : '☰'}
                </button>
              </div>

              {/* Row 2: Icon bar (mobile only) */}
              <div className="nav-icon-bar">
                <button className="nav-action-btn" onClick={() => setDarkMode(!darkMode)}>
                  <span>{darkMode ? '☀️' : '🌙'}</span>
                  Theme
                </button>
                <button className="nav-action-btn" onClick={() => navigateTo('wishlist')}>
                  <span>❤️</span>
                  Wishlist {wishlist.length > 0 && <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.75rem' }}>{wishlist.length}</span>}
                </button>
                <button className="nav-action-btn" onClick={() => { navigateTo('trackOrder'); }}>
                  <span>📦</span>
                  Track
                </button>
                <button className="nav-action-btn" onClick={() => isLoggedIn ? navigateTo('profile') : navigateTo('login')}>
                  <span>👤</span>
                  {isLoggedIn ? 'Profile' : 'Account'}
                </button>
                <button className="nav-action-btn" onClick={() => setIsCartOpen(true)}>
                  <span>🛒</span>
                  Cart {cart.length > 0 && <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.75rem' }}>{cart.length}</span>}
                </button>
              </div>

              {/* Row 3: Category links */}
              <div className={`nav-bottom ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="nav-links">
                  <li><a href="#" onClick={goHome} className={view === 'home' ? 'active' : ''}>Home</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Mobiles'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'Mobiles' ? 'active' : ''}>Mobiles</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('TV & Audio'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'TV & Audio' ? 'active' : ''}>TV & Audio</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Refrigerators'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'Refrigerators' ? 'active' : ''}>Refrigerators</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Home Appliances'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'Home Appliances' ? 'active' : ''}>Washers</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('AC'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'AC' ? 'active' : ''}>AC</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Furniture'); setIsMobileMenuOpen(false); }} className={view === 'category' && selectedCategory === 'Furniture' ? 'active' : ''}>Furniture</a></li>
                  <li><button onClick={() => { navigateTo('swipe'); setIsMobileMenuOpen(false); }} style={{ background: 'transparent', border: 'none', color: '#e11d48', fontWeight: 'bold', cursor: 'pointer' }}>Vibe Check 🔥</button></li>
                </ul>
              </div>
            </div>
          </nav>

      {view === 'home' ? (
        <main className="container animate-fade-in">
        {/* Hero Section */}
        <motion.section 
          className="hero"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="hero-content">
            <h1>Make Your House A Home</h1>
            <p>Discover our premium collection of hand-crafted furniture designed to elevate your living space.</p>
            <button className="btn-primary">Shop Now</button>
          </div>
          <div className="hero-image-overlay" style={{ backgroundImage: 'url(/modern_sofa_1778266394557.png)' }}></div>
        </motion.section>

        {/* Quick Categories */}
        <motion.section 
          className="category-icons"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx} 
              className="category-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              onClick={() => { handleCategorySelect(cat.name); }}
            >
              <div className="icon-wrapper">
                <img src={cat.icon} alt={cat.name} onError={(e) => { e.target.src = '/modern_sofa_1778266394557.png'; }} />
              </div>
              <span>{cat.name}</span>
            </motion.div>
          ))}
        </motion.section>

        {/* Promo Grid */}
        <motion.section 
          className="promo-grid"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {promoCards.map((promo, idx) => (
            <div key={idx} className="promo-card">
              <img src={promo.img} alt={promo.title} />
              <div className="promo-overlay">
                <h3>{promo.title}</h3>
                <button className="btn-primary" style={{ width: 'fit-content' }} onClick={() => handleSearch(promo.query)}>Explore</button>
              </div>
            </div>
          ))}
        </motion.section>

        {/* Shop By Room */}
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >Shop By Room</motion.h2>
        <motion.section 
          className="room-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {rooms.map((room, idx) => (
            <motion.div 
              key={idx} 
              className="room-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <img src={room.img} alt={room.name} />
              <h4>{room.name}</h4>
            </motion.div>
          ))}
        </motion.section>

        {/* EMI Banner */}
        <motion.section 
          className="emi-banner"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="emi-content">
            <h2>Furniture EMI Carnival</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', opacity: 0.9 }}>Upgrade your home with 0% interest on leading bank cards.</p>
            <button className="btn-primary">View Offers</button>
          </div>
          <img src="/modern_sofa_1778266394557.png" alt="EMI Offers" style={{ borderRadius: '1rem', height: '200px', objectFit: 'cover' }} />
        </motion.section>

        {/* Featured Products */}
        <motion.h2 
          id="trending"
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >Trending in {selectedCategory}</motion.h2>
        <motion.section 
          key={selectedCategory} // Force re-animation when category changes
          className="product-grid"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {productDatabase[selectedCategory].map((product, idx) => (
            <motion.div 
              key={idx} 
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className={`wishlist-btn ${wishlist.some(w => w.name === product.name) ? 'active' : ''}`} onClick={(e) => toggleWishlist(product, e)}>
                {wishlist.some(w => w.name === product.name) ? '❤️' : '🤍'}
              </div>
              <button className="quick-view-btn" onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}>Quick View</button>
              <img src={product.img} alt={product.name} className="product-image" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }} />
              <span className="brand-tag">{product.brand}</span>
              <h3 className="product-title" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
              <div className="product-price">{product.price}</div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', background: 'var(--primary-color)', border: 'none' }} onClick={() => buyNow(product)}>Place Order</button>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Buying Guide */}
        <motion.section 
          className="buying-guide"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2>Things to look at before buying furniture online</h2>
          <p>If you have just recently moved into a new home, then you would probably understand the actual difficulty of having to buy furniture that will fully make your house a home. While most people end up buying more than what they set out to buy, in other cases it is just not enough.</p>
          
          <h3>Best sofa sets for your living space</h3>
          <p>There’s something really relaxing about chilling out in your new living room. A sofa can do to you what a bed can in terms of comfort and for that it becomes a must-have for the living space. Getting a new sofa can just be the perfect addition for lounging or even relaxing at the end of the day.</p>
          
          <h3>Mattresses a must as bedroom furniture</h3>
          <p>A comfortable mattress is definitely another highly essential furniture item that can elevate the feel of your home. Older mattresses won’t really give your body the needed support to stay cozy throughout the night.</p>
          <ul>
            <li>Medium-hard mattresses</li>
            <li>Gel-based mattresses</li>
            <li>Spring foam mattresses</li>
            <li>Orthopedic mattresses</li>
          </ul>
        </motion.section>
        {renderRecentlyViewed()}
      </main>
      ) : view === 'category' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{selectedCategory}</span>
        </div>

        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: 0, textAlign: 'left' }}
        >{selectedCategory}</motion.h2>

        <div className="filter-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: '500' }}>Filter by Brand:</span>
            <select className="filter-select" value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)}>
              <option value="All">All Brands</option>
              {[...new Set(productDatabase[selectedCategory].map(p => p.brand))].map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: '500' }}>Sort by:</span>
            <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <motion.section 
          key={`${selectedCategory}-${sortBy}-${filterBrand}`} 
          className="product-grid"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {getProcessedProducts(productDatabase[selectedCategory]).map((product, idx) => (
            <motion.div 
              key={idx} 
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
            >
              <div className={`wishlist-btn ${wishlist.some(w => w.name === product.name) ? 'active' : ''}`} onClick={(e) => toggleWishlist(product, e)}>
                {wishlist.some(w => w.name === product.name) ? '❤️' : '🤍'}
              </div>
              <button className="quick-view-btn" onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}>Quick View</button>
              <img src={product.img} alt={product.name} className="product-image" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                <span className="brand-tag">{product.brand}</span>
                <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" checked={compareList.some(p => p.name === product.name)} onChange={(e) => toggleCompare(product, e)} /> Compare
                </label>
              </div>
              <h3 className="product-title" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
              <div className="product-price">{product.price}</div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', background: 'var(--primary-color)', border: 'none' }} onClick={() => buyNow(product)}>Place Order</button>
              </div>
            </motion.div>
          ))}
        </motion.section>
      </main>
      ) : view === 'swipe' ? (
      <main className="container animate-fade-in" style={{ paddingTop: '2rem' }}>
         <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="section-title" style={{ display: 'inline-block', margin: 0 }}>Vibe Check 🔥</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Swipe right if you love it, left to pass. Find your perfect match.</p>
         </div>
         <div className="swipe-container">
            {allProducts.length > 0 && (
               <div className={`swipe-card ${swipeDirection ? `swipe-${swipeDirection}` : ''}`}>
                  <span className="brand-tag">{allProducts[swipeIndex].brand}</span>
                  <img src={allProducts[swipeIndex].img} alt={allProducts[swipeIndex].name} className="swipe-image" />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{allProducts[swipeIndex].name}</h3>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{allProducts[swipeIndex].price}</div>
                  
                  <div className="swipe-actions">
                     <button className="swipe-btn nope" onClick={() => handleSwipe('left')}>❌</button>
                     <button className="swipe-btn buy" onClick={() => {
                        addToCart(allProducts[swipeIndex]);
                        setIsCartOpen(true);
                     }}>🛒</button>
                     <button className="swipe-btn like" onClick={() => handleSwipe('right')}>💚</button>
                  </div>
               </div>
            )}
         </div>
      </main>
      ) : view === 'search' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Search Results</span>
        </div>

        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: 0, textAlign: 'left' }}
        >
          {searchResults.length > 0 ? `Showing results for "${searchQuery}"` : `No results found for "${searchQuery}"`}
        </motion.h2>

        {searchResults.length > 0 && (
          <>
            <div className="filter-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontWeight: '500' }}>Filter by Brand:</span>
                <select className="filter-select" value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)}>
                  <option value="All">All Brands</option>
                  {[...new Set(searchResults.map(p => p.brand))].map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontWeight: '500' }}>Sort by:</span>
                <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
            <motion.section 
              key={`${searchQuery}-${sortBy}-${filterBrand}`} 
              className="product-grid"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {getProcessedProducts(searchResults).map((product, idx) => (
              <motion.div 
                key={idx} 
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <div className={`wishlist-btn ${wishlist.some(w => w.name === product.name) ? 'active' : ''}`} onClick={(e) => toggleWishlist(product, e)}>
                  {wishlist.some(w => w.name === product.name) ? '❤️' : '🤍'}
                </div>
                <img src={product.img} alt={product.name} className="product-image" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="brand-tag">{product.brand}</span>
                  <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={compareList.some(p => p.name === product.name)} onChange={(e) => toggleCompare(product, e)} /> Compare
                  </label>
                </div>
                <h3 className="product-title" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
                <div className="product-price">{product.price}</div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', background: 'var(--primary-color)', border: 'none' }} onClick={() => buyNow(product)}>Place Order</button>
              </div>
              </motion.div>
            ))}
          </motion.section>
          </>
        )}
      </main>
      ) : view === 'cart' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0 }}>Your Shopping Cart</h2>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <span style={{ fontSize: '4rem' }}>🛒</span>
            <h3>Your cart is empty</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
            <button className="btn-primary" onClick={goHome}>Continue Shopping</button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cart.map((item, idx) => (
                <div key={idx} className="cart-item">
                  <img src={item.img} alt={item.name} />
                  <div className="cart-item-info">
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h4>
                    <span className="brand-tag" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>{item.brand}</span>
                    <div style={{ fontWeight: '600', color: 'var(--primary-color)' }}>{item.price}</div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <button 
                          style={{ padding: '0.2rem 0.6rem', border: 'none', background: 'none', cursor: 'pointer' }}
                          onClick={() => {
                            const newCart = [...cart];
                            if (newCart[idx].qty > 1) {
                              newCart[idx].qty -= 1;
                              setCart(newCart);
                            }
                          }}
                        >-</button>
                        <span style={{ padding: '0 0.5rem', minWidth: '20px', textAlign: 'center' }}>{item.qty || 1}</span>
                        <button 
                          style={{ padding: '0.2rem 0.6rem', border: 'none', background: 'none', cursor: 'pointer' }}
                          onClick={() => {
                            const newCart = [...cart];
                            newCart[idx].qty = (newCart[idx].qty || 1) + 1;
                            setCart(newCart);
                          }}
                        >+</button>
                      </div>
                    </div>
                  </div>
                  <button 
                    style={{ background: 'none', border: 'none', color: '#e11d48', cursor: 'pointer', padding: '0.5rem' }}
                    onClick={() => {
                      const newCart = [...cart];
                      newCart.splice(idx, 1);
                      setCart(newCart);
                    }}
                  >🗑️</button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3 style={{ margin: '0 0 1.5rem 0' }}>Order Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Delivery</span>
                <span style={{ color: 'green' }}>Free</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: '700', fontSize: '1.2rem' }}>
                <span>Total</span>
                <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <button 
                className="btn-primary" 
                style={{ width: '100%' }}
                onClick={() => {
                  if (isLoggedIn) {
                    setCheckoutStep('address');
                    navigateTo('checkout');
                  } else {
                    navigateTo('login');
                  }
                }}
              >Proceed to Checkout</button>
            </div>
          </div>
        )}
      </main>
      ) : view === 'login' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem', display: 'flex', justifyContent: 'center' }}>
        <div className="login-card" style={{ maxWidth: '450px', width: '100%' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            {authMode === 'login' ? 'Sign in to complete your purchase' : 'Join Darling Retail for the best shopping experience'}
          </p>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {authMode === 'signup' && (
              <>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                  value={loginForm.name}
                  onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                  value={loginForm.phone}
                  onChange={(e) => setLoginForm({...loginForm, phone: e.target.value})}
                />
                <textarea 
                  placeholder="Shipping Address" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', minHeight: '80px', fontFamily: 'inherit' }}
                  value={loginForm.address}
                  onChange={(e) => setLoginForm({...loginForm, address: e.target.value})}
                />
              </>
            )}
            <input 
              type="email" 
              placeholder="Email Address" 
              style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              value={loginForm.email}
              onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
            />
            <input 
              type="password" 
              placeholder="Password" 
              style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              value={loginForm.password}
              onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
            />
          </div>

          <button 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '2rem' }} 
            onClick={() => {
              const userData = authMode === 'signup' ? loginForm : { ...loginForm, name: loginForm.email.split('@')[0] };
              setUser(userData);
              setIsLoggedIn(true);
              localStorage.setItem('isLoggedIn', 'true');
              localStorage.setItem('darlingUser', JSON.stringify(userData));
              
              if (cart.length > 0) {
                setCheckoutStep('address');
                navigateTo('checkout');
              } else {
                navigateTo('home');
              }
            }}
          >
            {authMode === 'login' ? 'Login & Continue' : 'Sign Up & Continue'}
          </button>
          
          <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <span 
              style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '600' }}
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
            >
              {authMode === 'login' ? 'Sign up' : 'Login'}
            </span>
          </p>
        </div>
      </main>
      ) : view === 'checkout' ? (
      <main className="container animate-fade-in" style={{ minHeight: '70vh', paddingTop: '4rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {checkoutStep !== 'success' && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '3rem' }}>
              <div style={{ textAlign: 'center', opacity: checkoutStep === 'address' ? 1 : 0.5 }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem auto' }}>1</div>
                <span style={{ fontWeight: '600' }}>Delivery Address</span>
              </div>
              <div style={{ textAlign: 'center', opacity: checkoutStep === 'payment' ? 1 : 0.5 }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: checkoutStep === 'payment' ? 'var(--primary-color)' : '#ddd', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem auto' }}>2</div>
                <span style={{ fontWeight: '600' }}>Payment & Review</span>
              </div>
            </div>
          )}

          {checkoutStep === 'address' ? (
            <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Where should we send your order?</h3>
              {checkoutFormError && <div style={{ background: '#fef2f2', color: '#e11d48', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #e11d48' }}>⚠️ {checkoutFormError}</div>}
              
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Full Name *</label>
                    <input type="text" value={user?.name || ''} onChange={(e) => setUser({...user, name: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="e.g. John Doe" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Mobile Number *</label>
                    <input type="tel" value={user?.phone || ''} onChange={(e) => setUser({...user, phone: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="10-digit mobile number" />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>PIN Code *</label>
                    <input type="text" value={user?.pincode || ''} onChange={(e) => setUser({...user, pincode: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="6 digits" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>City / State</label>
                    <input type="text" value={user?.city || ''} onChange={(e) => setUser({...user, city: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="e.g. Chennai, Tamil Nadu" />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Complete Address *</label>
                  <textarea value={user?.address || ''} onChange={(e) => setUser({...user, address: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', minHeight: '80px', background: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="House No, Building, Street, Area" />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.8rem', fontWeight: '500' }}>Save Address As</label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className={`btn-secondary ${user?.addressType === 'Home' ? 'active-btn' : ''}`} onClick={() => setUser({...user, addressType: 'Home'})} style={{ background: user?.addressType === 'Home' ? 'var(--primary-color)' : '', color: user?.addressType === 'Home' ? 'white' : '' }}>🏠 Home</button>
                    <button className={`btn-secondary ${user?.addressType === 'Office' ? 'active-btn' : ''}`} onClick={() => setUser({...user, addressType: 'Office'})} style={{ background: user?.addressType === 'Office' ? 'var(--primary-color)' : '', color: user?.addressType === 'Office' ? 'white' : '' }}>🏢 Office</button>
                    <button className={`btn-secondary ${user?.addressType === 'Other' ? 'active-btn' : ''}`} onClick={() => setUser({...user, addressType: 'Other'})} style={{ background: user?.addressType === 'Other' ? 'var(--primary-color)' : '', color: user?.addressType === 'Other' ? 'white' : '' }}>📍 Other</button>
                  </div>
                </div>

                {/* Gift & Delivery Enhancements */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: isGift ? 'var(--primary-light)' : 'transparent', padding: '1rem', borderRadius: '8px', border: `1px solid ${isGift ? 'var(--primary-color)' : 'var(--border-color)'}` }}>
                    <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} style={{ width: '1.2rem', height: '1.2rem' }} />
                    <span style={{ fontWeight: '500' }}>🎁 Mark as Gift (Premium Wrap + ₹150)</span>
                  </label>
                  {isGift && (
                     <textarea value={giftMsg} onChange={(e) => setGiftMsg(e.target.value)} placeholder="Enter your gift message..." style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', minHeight: '60px' }} />
                  )}

                  <div>
                     <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Precision Delivery Slot ⏱️</label>
                     <select value={deliverySlot} onChange={(e) => setDeliverySlot(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }}>
                        <option value="">Anytime Delivery (Free)</option>
                        <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                        <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                        <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                     </select>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1rem' }}>
                  <button className="btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }} onClick={() => {
                    if (!user?.name || !user?.phone || !user?.address || !user?.pincode) {
                      setCheckoutFormError('Please fill in all required fields marked with *');
                      return;
                    }
                    if (user.phone.length < 10) {
                      setCheckoutFormError('Please enter a valid 10-digit mobile number');
                      return;
                    }
                    setCheckoutFormError('');
                    localStorage.setItem('darlingUser', JSON.stringify(user));
                    setCheckoutStep('payment');
                  }}>Deliver to this Address</button>
                </div>
              </div>
            </div>
          ) : checkoutStep === 'payment' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
              <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Select Payment Method</h3>
                <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                  {['UPI (GPay, PhonePe, Paytm)', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery (COD)', 'Darling EMI Network'].map((method) => (
                    <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', background: paymentMethod === method ? 'rgba(0, 77, 153, 0.05)' : 'transparent', borderColor: paymentMethod === method ? 'var(--primary-color)' : 'var(--border-color)' }}>
                      <input type="radio" name="payment" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                      <span style={{ fontWeight: '500' }}>{method}</span>
                      {method === 'Darling EMI Network' && <span style={{ background: '#fef2f2', color: '#e11d48', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', marginLeft: 'auto' }}>No Cost EMI</span>}
                    </label>
                  ))}
                </div>
                <button className="btn-secondary" onClick={() => setCheckoutStep('address')}>← Back to Address</button>
              </div>

              {/* Order Summary Sidebar */}
              <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                
                <div style={{ marginBottom: '1.5rem', background: 'var(--bg-color)', padding: '1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem' }}>
                  <input type="text" placeholder="Promo / Coupon Code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} style={{ flex: 1, padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--card-bg)', color: 'var(--text-primary)' }} />
                  <button className="btn-secondary" onClick={applyPromo} style={{ background: 'var(--text-primary)', color: 'var(--card-bg)' }}>Apply</button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  <span>GST (18%)</span>
                  <span>₹{Math.round(getCartTotal() * 0.18).toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#52c41a', fontWeight: '500' }}>
                    <span>Discount Applied</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  <span>Shipping & Installation</span>
                  <span style={{ color: '#52c41a', fontWeight: '500' }}>FREE</span>
                </div>
                {isGift && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                    <span>Gift Wrap & Message</span>
                    <span>₹150</span>
                  </div>
                )}
                <hr style={{ border: 'none', borderTop: '1px dashed var(--border-color)', margin: '1.5rem 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: '700', fontSize: '1.5rem', color: 'var(--primary-color)' }}>
                  <span>Total</span>
                  <span>₹{((getCartTotal() * 1.18) - discountAmount + (isGift ? 150 : 0)).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </div>
                
                <div style={{ background: 'rgba(82, 196, 26, 0.1)', color: '#237804', padding: '0.8rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>🚚</span> Guaranteed Delivery {deliverySlot ? `on ${getDeliveryEstimate()} (${deliverySlot})` : `by ${getDeliveryEstimate()}`}
                </div>

                <button className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} onClick={() => {
                  placeOrder();
                }}>Confirm & Pay securely</button>
                <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  🔒 SSL Encrypted Checkout
                </div>
              </div>
            </div>
          ) : checkoutStep === 'processing' ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <div className="spinner"></div>
              <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Processing Payment...</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Please do not close or refresh this page.</p>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Order Placed Successfully!</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                Thank you, <strong>{user?.name}</strong>! Your order has been confirmed. You chose <strong>{paymentMethod}</strong> as your payment method.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-secondary" onClick={() => navigateTo('trackOrder')}>Track Order</button>
                <button className="btn-primary" onClick={goHome}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>
      </main>
      ) : view === 'product' && selectedProduct ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{selectedProduct.name}</span>
        </div>

        <div className="product-details-grid">
          {/* Left Col: Images */}
          <div className="product-gallery">
            <div className="img-zoom-container" onMouseMove={handleZoomMouseMove} onMouseLeave={(e) => { e.currentTarget.querySelector('img').style.transformOrigin = 'center center'; }}>
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={getProductDetails(selectedProduct).photos[activeImage]} 
                alt={selectedProduct.name} 
                className="main-gallery-image" 
                style={{ filter: `hue-rotate(${customColor}deg)`, transition: 'filter 0.3s' }}
              />
            </div>
            <div className="thumbnail-list">
              {getProductDetails(selectedProduct).photos.map((photo, idx) => (
                <img 
                  key={idx} 
                  src={photo} 
                  onClick={() => setActiveImage(idx)}
                  className={activeImage === idx ? 'active-thumb' : ''}
                  alt={`thumbnail-${idx}`}
                />
              ))}
            </div>
          </div>

          {/* Right Col: Info */}
          <div className="product-info-panel" style={{ padding: '1rem 0' }}>
            <span className="brand-tag">{selectedProduct.brand}</span>
            <h1 style={{ margin: '0.5rem 0', fontSize: '2.5rem', lineHeight: '1.2' }}>{selectedProduct.name}</h1>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{selectedProduct.price}</div>
            
            {/* Delivery Date Estimator */}
            <div className="delivery-estimator" style={{ background: 'var(--card-bg)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Check Delivery Options</span>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="text" 
                  maxLength="6"
                  placeholder="Enter Pincode" 
                  value={deliveryPincode}
                  onChange={(e) => setDeliveryPincode(e.target.value.replace(/\D/g, ''))}
                  style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', flex: 1, background: 'var(--bg-color)', color: 'var(--text-primary)' }}
                />
                <button 
                  className="btn-secondary"
                  style={{ padding: '0.8rem 1.5rem', background: 'var(--primary-color)', color: 'white', border: 'none' }}
                  onClick={() => {
                    if (deliveryPincode.length === 6) {
                      const d = new Date();
                      d.setDate(d.getDate() + 3);
                      setDeliveryEstimateMsg(`🚚 Free Delivery by ${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}`);
                    } else {
                      setDeliveryEstimateMsg('❌ Please enter a valid 6-digit pincode');
                    }
                  }}
                >Check</button>
              </div>
              {deliveryEstimateMsg && <div style={{ fontSize: '0.9rem', color: deliveryEstimateMsg.includes('Free') ? '#10b981' : '#ef4444', fontWeight: '600', marginTop: '0.5rem' }}>{deliveryEstimateMsg}</div>}
            </div>

            {/* Virtual Color Customizer */}
            <div style={{ marginBottom: '1.5rem' }}>
               <span style={{ fontSize: '0.9rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Virtual Color Customizer</span>
               <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button onClick={() => setCustomColor(0)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#ccc', border: customColor === 0 ? '2px solid var(--primary-color)' : '2px solid transparent', cursor: 'pointer' }} title="Original"></button>
                  <button onClick={() => setCustomColor(90)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#a8ff78', border: customColor === 90 ? '2px solid var(--primary-color)' : '2px solid transparent', cursor: 'pointer' }} title="Green Tint"></button>
                  <button onClick={() => setCustomColor(210)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#78ffd6', border: customColor === 210 ? '2px solid var(--primary-color)' : '2px solid transparent', cursor: 'pointer' }} title="Blue Tint"></button>
                  <button onClick={() => setCustomColor(300)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#ff78eb', border: customColor === 300 ? '2px solid var(--primary-color)' : '2px solid transparent', cursor: 'pointer' }} title="Pink Tint"></button>
               </div>
            </div>

            {/* EMI Calculator */}
            <div style={{ marginBottom: '2rem', background: 'var(--card-bg)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Interactive EMI Calculator</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Down Payment: {emiDownPayment}%</span>
               </div>
               <input type="range" min="0" max="50" step="5" value={emiDownPayment} onChange={(e) => setEmiDownPayment(Number(e.target.value))} style={{ width: '100%', marginBottom: '1rem', cursor: 'pointer' }} />
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>6 Months</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>₹{Math.round((parseInt(selectedProduct.price.replace(/[^0-9]/g, '')) * (1 - emiDownPayment/100)) / 6).toLocaleString('en-IN')} / mo</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>12 Months</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>₹{Math.round((parseInt(selectedProduct.price.replace(/[^0-9]/g, '')) * (1 - emiDownPayment/100)) / 12).toLocaleString('en-IN')} / mo</span>
               </div>
            </div>
            
            <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              {getProductDetails(selectedProduct).description}
            </p>

            <h3 style={{ marginBottom: '1rem' }}>Key Features</h3>
            <ul style={{ marginBottom: '2rem', paddingLeft: '1.5rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              {getProductDetails(selectedProduct).features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>

            <div style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Inclusive of all taxes</div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <button className="btn-add-cart" style={{ flex: 2, padding: '1rem' }} onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
              <button className="btn-secondary" style={{ flex: 1, padding: '1rem', background: 'var(--primary-color)', color: 'white', border: 'none' }} onClick={() => startHaggle(selectedProduct)}>🤝 Negotiate Price</button>
              <div className={`wishlist-btn ${wishlist.some(w => w.name === selectedProduct.name) ? 'active' : ''}`} style={{ position: 'relative', width: '3.5rem', height: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }} onClick={(e) => toggleWishlist(selectedProduct, e)}>
                {wishlist.some(w => w.name === selectedProduct.name) ? '❤️' : '🤍'}
              </div>
            </div>

            {/* Find in Store Button */}
            <button 
              className="btn-secondary" 
              style={{ width: '100%', padding: '1rem', background: 'rgba(0, 86, 179, 0.05)', color: 'var(--primary-color)', border: '1px solid var(--primary-color)', marginBottom: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 'bold' }} 
              onClick={() => { setShowStoreLocator(true); setReservationCode(null); setReservationStore(null); setLocatorSearched(false); }}
            >
              📍 Check In-Store Availability & Reserve
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0 }}>Customer Reviews</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '2rem', color: '#f59e0b' }}>★★★★☆</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>4.8 out of 5</span>
            <span style={{ color: 'var(--text-secondary)' }}>(124 Global Ratings)</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="review-card">
              <div style={{ display: 'flex', gap: '0.5rem', color: '#f59e0b', marginBottom: '0.5rem' }}>★★★★★</div>
              <h4 style={{ marginBottom: '0.5rem' }}>Absolutely perfect!</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>"The quality of the {selectedProduct.name} exceeded my expectations. Delivery was prompt and installation was a breeze. Highly recommended!"</p>
              <div style={{ fontSize: '0.8rem', color: '#999' }}>- Rahul V., Verified Buyer</div>
            </div>
            <div className="review-card">
              <div style={{ display: 'flex', gap: '0.5rem', color: '#f59e0b', marginBottom: '0.5rem' }}>★★★★★</div>
              <h4 style={{ marginBottom: '0.5rem' }}>Premium look and feel</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>"Darling Retail always delivers on quality. This is an authentic {selectedProduct.brand} product with great warranty support."</p>
              <div style={{ fontSize: '0.8rem', color: '#999' }}>- Priya M., Verified Buyer</div>
            </div>
            <div className="review-card">
              <div style={{ display: 'flex', gap: '0.5rem', color: '#f59e0b', marginBottom: '0.5rem' }}>★★★★☆</div>
              <h4 style={{ marginBottom: '0.5rem' }}>Great value for money</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>"Bought it during the EMI carnival. Excellent product, though delivery took an extra day. Still, 5 stars for the product itself."</p>
              <div style={{ fontSize: '0.8rem', color: '#999' }}>- Karthik K., Verified Buyer</div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div style={{ marginTop: '4rem' }}>
          <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0 }}>You Might Also Like</h2>
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {allProducts.filter(p => p.brand === selectedProduct.brand || p.price === selectedProduct.price).slice(0, 4).map((product, idx) => (
              <motion.div 
                key={idx} 
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={`wishlist-btn ${wishlist.some(w => w.name === product.name) ? 'active' : ''}`} onClick={(e) => toggleWishlist(product, e)}>
                  {wishlist.some(w => w.name === product.name) ? '❤️' : '🤍'}
                </div>
                <img src={product.img} alt={product.name} className="product-image" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }} />
                <span className="brand-tag">{product.brand}</span>
                <h3 className="product-title" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
                <div className="product-price">{product.price}</div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                  <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                  <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', background: 'var(--primary-color)', border: 'none' }} onClick={() => buyNow(product)}>Place Order</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      ) : view === 'trackOrder' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem' }}>
        <h2 className="section-title">Track Your Orders</h2>
        
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You don't have any active orders to track right now.</p>
            <button className="btn-primary" onClick={goHome}>Go Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            {orders.map((order, orderIdx) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: orderIdx * 0.1 }}
                style={{ textAlign: 'left', background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Order <span style={{ color: 'var(--primary-color)' }}>{order.id}</span></h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Placed on {order.orderDate}</p>
                    <div style={{ marginTop: '0.5rem', display: 'inline-block', background: 'rgba(0,77,153,0.1)', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600' }}>
                      Delivery to {order.addressType}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--primary-color)' }}>₹{order.total.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Paid via {paymentMethod}</div>
                    <button 
                      className="btn-secondary" 
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', marginLeft: 'auto' }}
                      onClick={() => {
                        const invoiceWindow = window.open('', '_blank');
                        invoiceWindow.document.write(`
                          <html><head><title>Invoice ${order.id}</title>
                          <style>
                            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #333; }
                            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0056b3; padding-bottom: 20px; margin-bottom: 30px; }
                            .brand h1 { margin: 0; color: #0056b3; }
                            .details { margin-bottom: 30px; }
                            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
                            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
                            th { background: #f8f9fa; }
                            .totals { width: 300px; margin-left: auto; }
                            .totals-row { display: flex; justify-content: space-between; padding: 8px 0; }
                            .final { font-size: 1.2rem; font-weight: bold; border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; }
                          </style></head><body>
                            <div class="header">
                              <div class="brand"><h1>Darling Retail</h1><p>GSTIN: 33AABCD1234E1Z5</p></div>
                              <div class="invoice-info"><h2>TAX INVOICE</h2><p>Order: <b>${order.id}</b></p><p>Date: ${order.orderDate.split(',')[0]}</p></div>
                            </div>
                            <div class="details">
                              <h3>Billed To:</h3>
                              <p>Customer Name: ${user?.name || 'Guest'}<br>Delivery Type: ${order.type || 'Standard Delivery'}<br>Address: ${order.addressType}</p>
                            </div>
                            <table>
                              <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
                              ${order.items.map(item => `<tr><td>${item.name}</td><td>1</td><td>${item.price}</td></tr>`).join('')}
                            </table>
                            <div class="totals">
                              <div class="totals-row"><span>Subtotal:</span><span>₹${order.subtotal.toLocaleString('en-IN')}</span></div>
                              <div class="totals-row"><span>GST (18%):</span><span>₹${order.gst.toLocaleString('en-IN')}</span></div>
                              <div class="totals-row"><span>Discount:</span><span>-₹${order.discount.toLocaleString('en-IN')}</span></div>
                              <div class="totals-row final"><span>Total:</span><span>₹${order.total.toLocaleString('en-IN')}</span></div>
                            </div>
                            <div style="margin-top: 50px; text-align: center; color: #666; font-size: 0.9rem;">
                              <p>Thank you for shopping with Darling Retail!</p>
                              <button onclick="window.print()" style="padding: 10px 20px; background: #0056b3; color: white; border: none; border-radius: 4px; cursor: pointer;">Print Invoice</button>
                            </div>
                          </body></html>
                        `);
                        invoiceWindow.document.close();
                      }}
                    >
                      🧾 Download Invoice
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Items Ordered</h4>
                  <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {order.items.map((item, itemIdx) => (
                      <div key={itemIdx} style={{ minWidth: '80px', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.5rem' }}>
                        <img src={item.img} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'contain', background: 'white' }} title={item.name} />
                      </div>
                    ))}
                  </div>
                </div>
                
                <h4 style={{ marginBottom: '1.5rem', fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Live Tracking</h4>
                
                {/* Advanced Tracker */}
                <div className="tracker-container" style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                   <div style={{ position: 'absolute', top: '15px', left: '30px', right: '30px', height: '4px', background: 'var(--border-color)', zIndex: 0 }}>
                     <div style={{ height: '100%', width: '50%', background: 'var(--secondary-color)', transition: 'width 1s' }}></div>
                   </div>
                   
                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '100px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'green', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', boxShadow: '0 0 0 4px var(--card-bg)' }}>✓</div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '600', textAlign: 'center' }}>Order Placed</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{order.orderDate.split(',')[0]}</span>
                   </div>
                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '100px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'green', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', boxShadow: '0 0 0 4px var(--card-bg)' }}>✓</div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '600', textAlign: 'center' }}>Shipped</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Today</span>
                   </div>
                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '100px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--secondary-color)', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', boxShadow: '0 0 0 4px var(--card-bg), 0 0 15px var(--secondary-color)' }}>🚚</div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', textAlign: 'center' }}>In Transit</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Arriving Soon</span>
                   </div>
                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, width: '100px', opacity: 0.4 }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--bg-color)', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', boxShadow: '0 0 0 4px var(--card-bg)' }}>📦</div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '600', textAlign: 'center' }}>Delivered</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Est. {order.deliveryDate}</span>
                   </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>Download Invoice</button>
                  <button 
                    className="btn-secondary" 
                    style={{ color: '#e11d48', borderColor: '#e11d48', padding: '0.5rem 1rem' }}
                    onClick={() => {
                      const updated = orders.filter(o => o.id !== order.id);
                      localStorage.setItem('darlingOrders', JSON.stringify(updated));
                      setOrders(updated);
                      showToast('Order Cancelled Successfully');
                    }}
                  >Cancel Order</button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      ) : view === 'profile' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ textAlign: 'left' }}>Your Profile</h2>
          
          {!user ? (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>Please login to view your profile</h3>
              <button className="btn-primary" onClick={() => navigateTo('login')}>Login Now</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
              {/* Sidebar / Info */}
              <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', height: 'fit-content' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1rem auto' }}>
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <h3>{user.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Member since 2024</p>
                </div>
                
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', marginBottom: '1rem', color: '#e11d48', borderColor: '#e11d48' }}
                  onClick={() => {
                    setIsLoggedIn(false);
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('darlingUser');
                    setUser(null);
                    navigateTo('home');
                  }}
                >Logout</button>
              </div>
              
              {/* Details */}
              <div style={{ display: 'grid', gap: '2rem' }}>
                <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Personal Information</h3>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Full Name</label>
                      <div style={{ fontWeight: '500' }}>{user.name}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Email Address</label>
                      <div style={{ fontWeight: '500' }}>{user.email}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Phone Number</label>
                      <div style={{ fontWeight: '500' }}>{user.phone || 'Not provided'}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Default Delivery Address</label>
                      <div style={{ fontWeight: '500' }}>{user.address || 'Not provided'}</div>
                    </div>
                  </div>
                </div>
                
                <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Recent Order Summary</h3>
                  {orders.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No recent orders found.</p>
                  ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{order.id}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{order.date}</div>
                          </div>
                          <div style={{ fontWeight: 'bold' }}>₹{order.total.toLocaleString('en-IN')}</div>
                          <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => navigateTo('trackOrder')}>Track</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      ) : view === 'wishlist' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0 }}>Your Wishlist</h2>
        {wishlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <span style={{ fontSize: '4rem' }}>🤍</span>
            <h3>Your wishlist is empty</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Save items you love by clicking the heart icon.</p>
            <button className="btn-primary" onClick={goHome}>Discover Products</button>
          </div>
        ) : (
          <div className="product-grid">
            {wishlist.map((product, idx) => (
              <motion.div 
                key={idx} 
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <div className="wishlist-btn active" onClick={(e) => toggleWishlist(product, e)}>
                  ❤️
                </div>
                <img src={product.img} alt={product.name} className="product-image" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }} />
                <span className="brand-tag">{product.brand}</span>
                <h3 className="product-title" onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
                <div className="product-price">{product.price}</div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                  <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                  <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', background: 'var(--primary-color)', border: 'none' }} onClick={() => buyNow(product)}>Place Order</button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      ) : null}

      <Chatbot addToCart={addToCart} openProduct={openProduct} />

      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            className="toast-container"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <span>✅</span> {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>About Us</h4>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>Darling Retail Pvt. Ltd. is one of the top retail brands, with 185+ Retail Outlets in Tamil Nadu & Pondicherry.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Shipping Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Categories</h4>
              <ul>
                <li><a href="#">Sofa Set Recliners</a></li>
                <li><a href="#">Beds & Mattresses</a></li>
                <li><a href="#">Office Furniture</a></li>
                <li><a href="#">Dining Tables</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul style={{ fontSize: '0.9rem' }}>
                <li>📞 7558149111</li>
                <li>📧 support@darlingretail.com</li>
                <li>📆 Mon - Sat: 10:00 AM - 08:00 PM</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; 2026 Darling Retail Store. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div 
              className="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="cart-drawer-header">
                <h3>Shopping Cart ({cart.length})</h3>
                <button className="cart-drawer-close" onClick={() => setIsCartOpen(false)}>×</button>
              </div>
              <div className="cart-drawer-body">
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-secondary)' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
                    <p>Your cart is empty.</p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="cart-drawer-item">
                      <img src={item.img} alt={item.name} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{item.name}</h4>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{item.brand}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: '600', color: 'var(--primary-color)' }}>
                             {item.negotiatedPrice ? `₹${item.negotiatedPrice.toLocaleString('en-IN')}` : item.price}
                             {item.negotiatedPrice && <span style={{ fontSize: '0.7rem', color: '#52c41a', marginLeft: '0.5rem', background: 'rgba(82,196,26,0.1)', padding: '2px 4px', borderRadius: '4px' }}>Negotiated</span>}
                          </span>
                          <button 
                            style={{ color: '#e11d48', fontSize: '0.8rem', border: '1px solid #e11d48', padding: '2px 6px', borderRadius: '4px', background: 'transparent' }}
                            onClick={() => {
                              const newCart = [...cart];
                              newCart.splice(idx, 1);
                              setCart(newCart);
                            }}
                          >Remove</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="cart-drawer-footer">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold' }}>
                    <span>Subtotal:</span>
                    <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
                  </div>
                  <button 
                    className="btn-primary" 
                    style={{ width: '100%' }}
                    onClick={() => {
                      setIsCartOpen(false);
                      if (isLoggedIn) {
                        setCheckoutStep('address');
                        navigateTo('checkout');
                      } else {
                        navigateTo('login');
                      }
                    }}
                  >Checkout</button>
                  <button 
                    className="btn-secondary" 
                    style={{ width: '100%', marginTop: '0.5rem' }}
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('cart');
                    }}
                  >View Full Cart</button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="quick-view-overlay" onClick={() => setQuickViewProduct(null)}>
            <motion.div 
              className="quick-view-modal"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="quick-view-close" onClick={() => setQuickViewProduct(null)}>×</button>
              <div style={{ background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                <img src={quickViewProduct.img} alt={quickViewProduct.name} style={{ width: '100%', maxHeight: '400px', objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
                <span className="brand-tag">{quickViewProduct.brand}</span>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{quickViewProduct.name}</h2>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{quickViewProduct.price}</div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                  Premium quality product guaranteed by Darling Retail. Experience the best in class features and durability.
                </p>
                <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
                  <button 
                    className="btn-primary" 
                    style={{ flex: 2 }} 
                    onClick={() => { addToCart(quickViewProduct); setQuickViewProduct(null); setIsCartOpen(true); }}
                  >Add to Cart</button>
                  <button 
                    className="btn-secondary" 
                    style={{ flex: 1 }} 
                    onClick={() => { setQuickViewProduct(null); openProduct(quickViewProduct); }}
                  >Full Details</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Haggle Modal */}
      <AnimatePresence>
         {isHaggling && (
            <div className="quick-view-overlay" onClick={() => setIsHaggling(false)}>
               <motion.div 
                  className="haggle-modal"
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
               >
                  <div className="haggle-header">
                     <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Negotiate Price</h2>
                     <button style={{ position: 'absolute', top: '15px', right: '20px', background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }} onClick={() => setIsHaggling(false)}>×</button>
                  </div>
                  <div className="haggle-chat-box">
                     {haggleChat.map((msg, i) => (
                        <div key={i} className={`haggle-msg ${msg.sender}`}>
                           {msg.text}
                        </div>
                     ))}
                  </div>
                  <div className="haggle-input-area">
                     <span style={{ fontSize: '1.2rem', padding: '0.5rem', color: 'var(--text-secondary)' }}>₹</span>
                     <input 
                        type="number" 
                        value={userOffer} 
                        onChange={(e) => setUserOffer(e.target.value)} 
                        placeholder="Enter your offer" 
                        style={{ flex: 1, padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }}
                        onKeyPress={(e) => e.key === 'Enter' && submitOffer()}
                     />
                     <button className="btn-primary" onClick={submitOffer}>Offer</button>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>

      {/* FOMO Toast */}
      <AnimatePresence>
        {fomoMsg && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -50 }}
            style={{
              position: 'fixed', bottom: '20px', left: '20px', background: 'var(--card-bg)',
              color: 'var(--text-primary)', padding: '1rem', borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 9999,
              display: 'flex', alignItems: 'center', gap: '0.8rem', borderLeft: '4px solid var(--primary-color)'
            }}
          >
            <div style={{ background: 'var(--bg-color)', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔔</div>
            <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{fomoMsg}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Advanced Store Locator Modal */}
      <AnimatePresence>
        {showStoreLocator && (
          <div className="quick-view-overlay" onClick={() => setShowStoreLocator(false)}>
            <motion.div 
              className="store-locator-modal"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="store-locator-header">
                <h2>📍 Find & Reserve In Store</h2>
                <button className="close-btn" onClick={() => setShowStoreLocator(false)}>✕</button>
              </div>

              {!reservationCode ? (
                <div className="store-locator-body">
                  <div className="locator-search-section">
                    <div className="search-input-group">
                      <input 
                        type="text" 
                        placeholder="Enter your Pincode or City" 
                        value={locatorPincode}
                        onChange={(e) => setLocatorPincode(e.target.value)}
                      />
                      <button 
                        className="btn-primary"
                        onClick={() => {
                          const query = locatorPincode.toLowerCase().trim();
                          if (query === '') {
                            setFilteredStores(mockStores);
                          } else {
                            const results = mockStores.filter(s => 
                              s.pincode.includes(query) || 
                              s.city.toLowerCase().includes(query) || 
                              s.district.toLowerCase().includes(query) ||
                              s.name.toLowerCase().includes(query)
                            );
                            setFilteredStores(results);
                          }
                          setLocatorSearched(true);
                        }}
                      >
                        Search
                      </button>
                    </div>
                    <div className="auto-detect-row">
                      <span>or</span>
                      <button 
                        className="btn-auto-detect"
                        onClick={() => {
                          setLocatorLoading(true);
                          setTimeout(() => {
                            setLocatorPincode('632004'); // Auto-detects Vellore
                            const results = mockStores.filter(s => s.pincode === '632004');
                            setFilteredStores(results);
                            setLocatorLoading(false);
                            setLocatorSearched(true);
                          }, 1500);
                        }}
                      >
                        {locatorLoading && !locatorSearched ? '⏳ Detecting...' : '🎯 Use my current location'}
                      </button>
                    </div>
                  </div>

                  {locatorSearched && (
                    <div className="locator-results-section">
                      {/* Simulated Map Visual */}
                      <div className="map-simulation">
                        <div className="map-marker-pulse"></div>
                        <span>Viewing stores near {locatorPincode}</span>
                      </div>

                      <div className="store-list">
                        {filteredStores.length === 0 ? (
                          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏢</div>
                            <h3 style={{ marginBottom: '0.5rem' }}>No Stores Found</h3>
                            <p>We couldn't find any Darling Retail showrooms near "{locatorPincode}". Try searching for a different pincode or city.</p>
                          </div>
                        ) : (
                          filteredStores.map(store => (
                            <div key={store.id} className="store-card">
                            <div className="store-card-top">
                              <div className="store-info-left">
                                <h3>{store.name}</h3>
                                <p className="store-address">{store.address}</p>
                                <p className="store-hours">🟢 {store.hours}</p>
                                <a href={`tel:${store.phone}`} className="store-phone">📞 {store.phone}</a>
                              </div>
                              <div className="store-info-right">
                                <span className="store-distance">{store.distance}</span>
                                {store.inStock ? (
                                  <span className="stock-badge in-stock">📦 In Stock</span>
                                ) : (
                                  <span className="stock-badge out-stock">❌ Out of Stock</span>
                                )}
                              </div>
                            </div>
                            <div className="store-card-bottom">
                              {store.inStock ? (
                                <button 
                                  className="btn-reserve" 
                                  onClick={() => {
                                    setReservationStore(store);
                                    triggerOtpFlow({ type: 'STORE_PICKUP', product: selectedProduct, store: store });
                                  }}
                                >
                                  Reserve for Pick-up
                                </button>
                              ) : (
                                <button className="btn-reserve disabled" disabled>Not Available</button>
                              )}
                              <button className="btn-directions">Directions</button>
                            </div>
                          </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="reservation-success">
                  <div className="success-checkmark">✓</div>
                  <h2>Reservation Confirmed!</h2>
                  <p>Your item has been reserved at:</p>
                  <h3>{reservationStore.name}</h3>
                  <p className="res-address">{reservationStore.address}</p>
                  <div className="reservation-code-box">
                    <span>Show this code at the counter</span>
                    <div className="code-display">#{reservationCode}</div>
                  </div>
                  <button className="btn-primary" onClick={() => setShowStoreLocator(false)}>Done</button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Compare Floating Action Bar */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'var(--card-bg)', boxShadow: '0 -4px 12px rgba(0,0,0,0.1)', padding: '1rem', zIndex: 9000, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <h3 style={{ margin: 0 }}>Compare ({compareList.length}/3)</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {compareList.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-color)', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', gap: '0.5rem', border: '1px solid var(--border-color)' }}>
                    <span>{p.name.substring(0, 15)}...</span>
                    <button onClick={(e) => toggleCompare(p, e)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontWeight: 'bold' }}>×</button>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-secondary" onClick={() => setCompareList([])}>Clear All</button>
              <button className="btn-primary" onClick={() => setShowCompareModal(true)} disabled={compareList.length < 2}>Compare Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Modal */}
      <AnimatePresence>
        {showCompareModal && (
          <div className="quick-view-overlay" onClick={() => setShowCompareModal(false)} style={{ zIndex: 10000 }}>
            <motion.div 
              className="quick-view-modal"
              style={{ width: '90%', maxWidth: '1000px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button className="close-btn" onClick={() => setShowCompareModal(false)}>×</button>
              <h2 style={{ marginBottom: '2rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem' }}>Product Comparison</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${compareList.length}, 1fr)`, gap: '2rem' }}>
                {compareList.map((p, i) => (
                  <div key={i} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
                    <img src={p.img} alt={p.name} style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{p.name}</h3>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1rem' }}>{p.price}</div>
                    <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '8px', textAlign: 'left', flex: 1 }}>
                      <p><strong>Brand:</strong> {p.brand}</p>
                      <p><strong>Warranty:</strong> 1 Year Comprehensive</p>
                      <p><strong>Delivery:</strong> Free</p>
                      <p><strong>Rating:</strong> ⭐⭐⭐⭐ (124)</p>
                    </div>
                    <button className="btn-primary" style={{ marginTop: '1rem', width: '100%' }} onClick={() => { addToCart(p); setShowCompareModal(false); }}>Add to Cart</button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* OTP Verification Modal */}
      <AnimatePresence>
        {showOtpModal && (
          <div className="quick-view-overlay" style={{ zIndex: 10001 }}>
            <motion.div 
              className="otp-modal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ marginBottom: '0.5rem' }}>Verify Your Order</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Enter the OTP sent to your registered number</p>
                <div style={{ padding: '0.8rem', background: '#eef2ff', color: 'var(--primary-color)', borderRadius: '8px', fontSize: '0.9rem', marginTop: '1rem', fontWeight: 'bold' }}>
                  Demo Mode Active: Use OTP {generatedOtp}
                </div>
              </div>
              
              <input 
                type="text" 
                maxLength="4"
                placeholder="• • • •"
                value={userOtpInput}
                onChange={(e) => setUserOtpInput(e.target.value.replace(/\D/g, ''))}
                style={{ width: '100%', padding: '1rem', fontSize: '2rem', textAlign: 'center', letterSpacing: '0.5rem', borderRadius: '8px', border: '2px solid var(--primary-color)', marginBottom: '1.5rem' }}
              />

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  className="btn-secondary" 
                  style={{ flex: 1, padding: '1rem' }}
                  onClick={() => setShowOtpModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary" 
                  style={{ flex: 2, padding: '1rem' }}
                  onClick={() => {
                    if (userOtpInput === generatedOtp) {
                      setShowOtpModal(false);
                      if (otpActionData?.type === 'DELIVERY') {
                        setCheckoutStep('processing');
                        setTimeout(() => {
                          finalizeOrder(otpActionData);
                          if (window.confetti) {
                            window.confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
                          }
                        }, 2000);
                      } else {
                        finalizeOrder(otpActionData);
                      }
                    } else {
                      showToast('Invalid OTP. Please try again.');
                    }
                  }}
                >
                  Verify & Proceed
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
    )}
    </AnimatePresence>
  );
}

export default App;
