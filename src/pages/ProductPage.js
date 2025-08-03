import React from 'react';
import ProductList from '../components/Products/ProductList';

const ProductsPage = () => {
    return (
        <div className="products-page">
            <h1>Available Products</h1>
            <ProductList />
        </div>
    );
};

export default ProductsPage;