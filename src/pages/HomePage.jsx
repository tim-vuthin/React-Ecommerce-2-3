
import React from 'react';
import ProductCard from '../components/product/ProductCard';
import { useProduct } from '../context/ProductContext';

function HomePage() {

  const { products, loading, error } = useProduct();

  console.log("Products:", products);
  console.log("Loading:", loading);

  return (
    <div className="mt-20 mx-auto">

      {/* Hero Section */}
      <div className="w-7xl rounded-4xl mx-auto p-10 bg-blue-900 h-120 flex">

        {/* Left Side */}
        <div className="w-1/2 h-full">

          <h1 className="text-5xl font-bold text-red-700">
            TechShop CAMBODIA
          </h1>

          <p className="text-white text-3xl font-medium mt-5">
            Welcome back and thank you for using our service!
          </p>

          <p className="text-white text-xl mt-3">
            Our website helps you buy everything you need
            with safe payments and the best customer service.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="p-3 text-2xl w-50 text-white bg-orange-600 rounded-4xl">
              Sign Up
            </button>

            <button className="p-3 text-2xl w-80 bg-amber-600 rounded-4xl text-white">
              About Us & Contact
            </button>
          </div>

          <div className="mt-5 flex gap-10 text-white">
            <p>Viewer</p>
            <p>Customer</p>
            <p>Rating Star</p>
            <p>Favorite</p>
          </div>

        </div>

        {/* Right Side */}
        <div className="w-1/2 h-full flex items-center justify-center">
          <img
            src="/src/assets/img/img-hero.png"
            alt="TechShop Hero"
            className="w-full h-full object-contain"
          />
        </div>

      </div>

      {/* Products Section */}
      <div className="w-7xl mx-auto mt-10">

        <h2 className="text-3xl font-bold mb-5">
          Our Products
        </h2>

        {loading ? (
          <p>Loading products...</p>

        ) : error ? (
          <p className="text-red-500">{error}</p>

        ) : products?.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">

            {products.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}

          </div>

        ) : (
          <p>No products available.</p>
        )}

      </div>

    </div>
  );
}

export default HomePage;
