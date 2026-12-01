import React from 'react'
import { useParams } from 'react-router-dom'
import { useProduct } from '../../context/ProductContext';

function ProductDetail() {
    const { id } = useParams();
    const { products } = useProduct();

    // Find the item first without destructuring the result immediately
    const product = products.find((item) => item.id === Number(id));

    // Handle the case where the product is not found (e.g., loading state or 404)
    if (!product) {
        return <div>Product not found or loading...</div>;
    }

    return (
        <div>
            <img src={product.image} alt={product.name} />
            <h1 className='text-9xl'>{product.name}</h1>
        </div>
    )
}

export default ProductDetail
