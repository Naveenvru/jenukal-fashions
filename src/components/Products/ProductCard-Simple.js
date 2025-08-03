import React from 'react';
import { useCart } from '../../context/AppContext';

const ProductCardSimple = ({ product }) => {
    const { id, name, price, image, available } = product;
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        if (available) {
            addToCart(product);
            if (window.showToast) {
                window.showToast(`${name} added to cart!`, 'success');
            }
        }
    };

    return (
        <div className="product-card-simple" style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            backgroundColor: 'white',
            textAlign: 'center',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}>
            <img 
                src={image} 
                alt={name}
                style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    marginBottom: '10px'
                }}
            />
            
            <h3 style={{
                fontSize: '1.1rem',
                margin: '10px 0',
                color: '#333',
                fontWeight: '500'
            }}>
                {name}
            </h3>
            
            <div style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: '#B12704',
                margin: '10px 0'
            }}>
                ₹{price}
            </div>
            
            {available ? (
                <button 
                    onClick={handleAddToCart}
                    style={{
                        backgroundColor: '#ff9900',
                        color: 'white',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        width: '100%',
                        transition: 'background-color 0.2s ease'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#e68900'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#ff9900'}
                >
                    Add to Cart
                </button>
            ) : (
                <div style={{
                    color: '#B12704',
                    fontWeight: 'bold',
                    padding: '10px',
                    backgroundColor: '#f1f1f1',
                    borderRadius: '4px'
                }}>
                    Out of Stock
                </div>
            )}
        </div>
    );
};

export default ProductCardSimple;
