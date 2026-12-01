
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
function ProductCard({ product }) {

    const { addToCart } = useProduct();

    const navigate = useNavigate();

    const navigatehandling = () => {
        navigate(`/product/${product.id}`);
    }

    return (
        <div
        onClick={()=>navigatehandling()}
         className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200">

            {/* Product Image */}
            <div className="h-56 bg-gray-100 flex items-center justify-center p-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                />
            </div>

            {/* Product Information */}
            <div className="p-5">

                <p className="text-sm text-blue-600 font-semibold">
                    {product.brand}
                </p>

                <h3 className="text-lg font-bold text-gray-800 mt-1">
                    {product.name}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                    {product.category}
                </p>

                <p className="text-xl font-bold text-red-600 mt-3">
                    ${product.price}
                </p>

                {/* Stock Status */}
               

                {/* Add To Cart */}
                <button
                    onClick={() => addToCart(product)}
                    disabled={product.quantity <= 0}
                    className={`w-full mt-4 py-3 rounded-xl font-semibold text-white transition ${
                        product.quantity <= 0
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    {product.quantity <= 0
                        ? 'Out of Stock'
                        : 'Add To Cart'
                    }
                </button>

            </div>
        </div>
    );
}

export default ProductCard;
