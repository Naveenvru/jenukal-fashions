import React from 'react';
import ProductCardSimple from './ProductCard-Simple';
import productsData from '../../data/products';

const ProductListSimple = ({ products = productsData }) => {
    return (
        <div className="product-list-simple" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px',
            padding: '20px'
        }}>
            {products.map(product => (
                <ProductCardSimple 
                    key={product.id} 
                    product={product}
                />
            ))}
        </div>
    );
};

export default ProductListSimple;
