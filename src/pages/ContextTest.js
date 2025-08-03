import React from 'react';
import { useLanguage, useCart } from '../context/AppContext';

const ContextTest = () => {
    const { currentLanguage, translate, setLanguage } = useLanguage();
    const { cartItems, addToCart, getCartCount } = useCart();

    const testProduct = {
        id: 'test-1',
        name: 'Test Product',
        price: 999,
        image: 'https://via.placeholder.com/200x200'
    };

    return (
        <div style={{
            padding: '30px',
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            fontFamily: 'Arial, sans-serif'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <h1 style={{
                    color: '#28a745',
                    textAlign: 'center',
                    marginBottom: '30px'
                }}>
                    🎯 Context Providers Working!
                </h1>
                
                {/* Language Test */}
                <div style={{
                    backgroundColor: '#e3f2fd',
                    padding: '20px',
                    borderRadius: '8px',
                    marginBottom: '20px'
                }}>
                    <h3>🌐 Language Context Test:</h3>
                    <p><strong>Current Language:</strong> {currentLanguage}</p>
                    <p><strong>Welcome Message:</strong> {translate('welcome')}</p>
                    <div style={{ marginTop: '10px' }}>
                        <button 
                            onClick={() => setLanguage('hi')}
                            style={{ margin: '5px', padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                        >
                            Hindi
                        </button>
                        <button 
                            onClick={() => setLanguage('kn')}
                            style={{ margin: '5px', padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                        >
                            Kannada
                        </button>
                        <button 
                            onClick={() => setLanguage('en')}
                            style={{ margin: '5px', padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                        >
                            English
                        </button>
                    </div>
                </div>

                {/* Cart Test */}
                <div style={{
                    backgroundColor: '#fff3cd',
                    padding: '20px',
                    borderRadius: '8px',
                    marginBottom: '20px'
                }}>
                    <h3>🛒 Cart Context Test:</h3>
                    <p><strong>Cart Count:</strong> {getCartCount()} items</p>
                    <button
                        onClick={() => addToCart(testProduct)}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        Add Test Product to Cart
                    </button>
                    
                    {cartItems.length > 0 && (
                        <div style={{ marginTop: '15px' }}>
                            <h4>Cart Items:</h4>
                            <ul>
                                {cartItems.map(item => (
                                    <li key={item.id}>
                                        {item.name} - ₹{item.price} (Qty: {item.quantity})
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div style={{
                    backgroundColor: '#d4edda',
                    padding: '20px',
                    borderRadius: '8px',
                    textAlign: 'center'
                }}>
                    <h3>✅ Ready for Navbar Integration!</h3>
                    <p>Both Context providers are working perfectly.</p>
                </div>
            </div>
        </div>
    );
};

export default ContextTest;
