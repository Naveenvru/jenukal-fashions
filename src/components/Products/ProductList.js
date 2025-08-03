import React from 'react';
import ProductCard from './ProductCard';
import productsData from '../../data/products';

const ProductList = ({ products = productsData }) => {
    return (
        <div className="product-list">
            {products.map(product => (
                <ProductCard 
                    key={product.id} 
                    product={product}
                />
            ))}
        </div>
    );
};

export default ProductList;