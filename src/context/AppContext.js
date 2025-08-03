import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Cart Context
const CartContext = createContext();

// Language Context
const LanguageContext = createContext();

// Cart Reducer
const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TO_CART':
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            } else {
                return {
                    ...state,
                    items: [...state.items, { ...action.payload, quantity: 1 }]
                };
            }
        
        case 'REMOVE_FROM_CART':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            };
        
        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                )
            };
        
        case 'CLEAR_CART':
            return {
                ...state,
                items: []
            };
        
        default:
            return state;
    }
};

// Language translations
const translations = {
    en: {
        welcome: 'Welcome to Jenukal Fashions',
        addToCart: 'Add to Cart',
        buyNow: 'Buy Now',
        cart: 'Cart',
        checkout: 'Checkout',
        todaysDeals: "Today's Deals",
        customerService: 'Customer Service',
        fashion: 'Fashion',
        home: 'Home',
        products: 'Products',
        outOfStock: 'Out of Stock',
        freeDelivery: 'FREE delivery',
        prime: 'Prime',
        reviews: 'reviews',
        rating: 'Rating'
    },
    hi: {
        welcome: 'जेनुकल फैशन्स में स्वागत है',
        addToCart: 'कार्ट में डालें',
        buyNow: 'अभी खरीदें',
        cart: 'कार्ट',
        checkout: 'चेकआउट',
        todaysDeals: 'आज की डील्स',
        customerService: 'ग्राहक सेवा',
        fashion: 'फैशन',
        home: 'होम',
        products: 'उत्पाद',
        outOfStock: 'स्टॉक में नहीं',
        freeDelivery: 'मुफ्त डिलीवरी',
        prime: 'प्राइम',
        reviews: 'समीक्षाएं',
        rating: 'रेटिंग'
    },
    kn: {
        welcome: 'ಜೆನುಕಲ್ ಫ್ಯಾಶನ್ಸ್‌ಗೆ ಸ್ವಾಗತ',
        addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
        buyNow: 'ಈಗ ಖರೀದಿಸಿ',
        cart: 'ಕಾರ್ಟ್',
        checkout: 'ಚೆಕ್‌ಔಟ್',
        todaysDeals: 'ಇಂದಿನ ಡೀಲ್‌ಗಳು',
        customerService: 'ಗ್ರಾಹಕ ಸೇವೆ',
        fashion: 'ಫ್ಯಾಷನ್',
        home: 'ಮುಖ್ಯ',
        products: 'ಉತ್ಪನ್ನಗಳು',
        outOfStock: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಇಲ್ಲ',
        freeDelivery: 'ಉಚಿತ ವಿತರಣೆ',
        prime: 'ಪ್ರೈಮ್',
        reviews: 'ವಿಮರ್ಶೆಗಳು',
        rating: 'ರೇಟಿಂಗ್'
    },
    te: {
        welcome: 'జెనుకల్ ఫ్యాషన్స్‌కు స్వాగతం',
        addToCart: 'కార్ట్‌లో వేయండి',
        buyNow: 'ఇప్పుడే కొనండి',
        cart: 'కార్ట్',
        checkout: 'చెక్‌అవుట్',
        todaysDeals: 'నేటి డీల్స్',
        customerService: 'కస్టమర్ సర్వీస్',
        fashion: 'ఫ్యాషన్',
        home: 'హోమ్',
        products: 'ఉత్పత్తులు',
        outOfStock: 'స్టాక్‌లో లేదు',
        freeDelivery: 'ఉచిత డెలివరీ',
        prime: 'ప్రైమ్',
        reviews: 'సమీక్షలు',
        rating: 'రేటింగ్'
    },
    ml: {
        welcome: 'ജെനുകൽ ഫാഷൻസിലേക്ക് സ്വാഗതം',
        addToCart: 'കാർട്ടിൽ ചേർക്കുക',
        buyNow: 'ഇപ്പോൾ വാങ്ങുക',
        cart: 'കാർട്ട്',
        checkout: 'ചെക്ക്ഔട്ട്',
        todaysDeals: 'ഇന്നത്തെ ഡീലുകൾ',
        customerService: 'ഉപഭോക്തൃ സേവനം',
        fashion: 'ഫാഷൻ',
        home: 'ഹോം',
        products: 'ഉൽപ്പന്നങ്ങൾ',
        outOfStock: 'സ്റ്റോക്കില്ല',
        freeDelivery: 'സൗജന്യ ഡെലിവറി',
        prime: 'പ്രൈം',
        reviews: 'അവലോകനങ്ങൾ',
        rating: 'റേറ്റിംഗ്'
    },
    ta: {
        welcome: 'ஜெனுகல் பேஷன்ஸுக்கு வரவேற்கிறோம்',
        addToCart: 'கார்ட்டில் சேர்க்கவும்',
        buyNow: 'இப்போது வாங்கவும்',
        cart: 'கார்ட்',
        checkout: 'செக்அவுட்',
        todaysDeals: 'இன்றைய டீல்கள்',
        customerService: 'வாடிக்கையாளர் சேவை',
        fashion: 'பேஷன்',
        home: 'முகப்பு',
        products: 'தயாரிப்புகள்',
        outOfStock: 'ஸ்டாக்கில் இல்லை',
        freeDelivery: 'இலவச டெலிவரி',
        prime: 'ப்ரைம்',
        reviews: 'விமர்சனங்கள்',
        rating: 'மதிப்பீடு'
    }
};

// Cart Provider
export const CartProvider = ({ children }) => {
    const [cartState, dispatch] = useReducer(cartReducer, {
        items: [],
        total: 0
    });

    // Calculate total whenever items change
    useEffect(() => {
        const total = cartState.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        dispatch({ type: 'UPDATE_TOTAL', payload: total });
    }, [cartState.items]);

    const addToCart = (product) => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
        // Show success message
        if (window.showToast) {
            window.showToast('Item added to cart!', 'success');
        }
    };

    const removeFromCart = (productId) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
        }
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const getCartCount = () => {
        return cartState.items.reduce((count, item) => count + item.quantity, 0);
    };

    const getCartTotal = () => {
        return cartState.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{
            items: cartState.items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartCount,
            getCartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

// Language Provider
export const LanguageProvider = ({ children }) => {
    const [currentLanguage, setCurrentLanguage] = React.useState('en');

    const changeLanguage = (lang) => {
        setCurrentLanguage(lang);
        localStorage.setItem('selectedLanguage', lang);
    };

    const t = (key) => {
        return translations[currentLanguage][key] || translations.en[key] || key;
    };

    // Load saved language on mount
    useEffect(() => {
        const savedLang = localStorage.getItem('selectedLanguage');
        if (savedLang && translations[savedLang]) {
            setCurrentLanguage(savedLang);
        }
    }, []);

    return (
        <LanguageContext.Provider value={{
            currentLanguage,
            changeLanguage,
            t,
            availableLanguages: [
                { code: 'en', name: 'English', flag: '🇺🇸' },
                { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
                { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
                { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
                { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
                { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
            ]
        }}>
            {children}
        </LanguageContext.Provider>
    );
};

// Custom hooks
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

// Timezone utility for Indian Standard Time
export const getIST = () => {
    const now = new Date();
    return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    }).format(now);
};

export const getISTTime = () => {
    const now = new Date();
    return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit'
    }).format(now);
};
