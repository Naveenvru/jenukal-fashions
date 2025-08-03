import React from 'react';
import ProductList from '../components/Products/ProductList';
import './ProductsPage.css';

const ProductsPage = () => {
    return (
        <div className="products-page">
            <div className="container">
                <h1>Our Products</h1>
                <ProductList />
            </div>
        </div>
    );
};

export default ProductsPage;