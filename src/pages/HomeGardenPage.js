import React from 'react';
import ProductList from '../components/Products/ProductList';
import products from '../data/products';

const HomeGardenPage = () => {
    const homeGardenProducts = products.filter(product => product.category === 'home-garden');

    return (
        <div className="category-page">
            <div className="container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                <div className="category-header" style={{ marginBottom: '30px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '10px' }}>🏠 Home & Garden</h1>
                    <p style={{ fontSize: '1.1rem', color: '#666' }}>
                        Transform your living space with our home essentials and garden supplies
                    </p>
                    <div style={{ 
                        background: '#ff9900', 
                        color: 'white', 
                        padding: '8px 16px', 
                        borderRadius: '20px', 
                        display: 'inline-block',
                        fontSize: '0.9rem',
                        fontWeight: 'bold'
                    }}>
                        {homeGardenProducts.length} Products Available
                    </div>
                </div>
                
                <ProductList products={homeGardenProducts} />
            </div>
        </div>
    );
};

export default HomeGardenPage;