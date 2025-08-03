import React from 'react';
import ProductList from '../components/Products/ProductList';
import products from '../data/products';

const FashionPage = () => {
    const fashionProducts = products.filter(product => product.category === 'fashion');

    return (
        <div className="category-page">
            <div className="container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                <div className="category-header" style={{ marginBottom: '30px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '10px' }}>👗 Fashion</h1>
                    <p style={{ fontSize: '1.1rem', color: '#666' }}>
                        Discover the latest trends in fashion with our premium collection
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
                        {fashionProducts.length} Products Available
                    </div>
                </div>
                
                <ProductList products={fashionProducts} />
            </div>
        </div>
    );
};

export default FashionPage;