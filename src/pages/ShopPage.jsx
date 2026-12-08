
import React from 'react';
import { useProduct } from '../context/ProductContext';
import ProductCard from '../components/product/ProductCard';

function ShopPage() {

  const {
    filterProduct,
    products,
    selectBrand,
    setSelectBrand,
    selectCategory,
    setSelectCategory
} = useProduct();

  const handleBrand = (brand) => {
    setSelectBrand(brand);
  };

  const handleCategory = (category) => {
    setSelectCategory(category);
  };
  const brands = [
    "All",
    ...new Set(products.map((product) => product.brand))
]; 
  const category = [
    "All",
    ...new Set(products.map((product)=>product.category))
  ]


  return (
    <div className="min-h-screen pt-10 mt-10">

      <div className="w-full max-w-7xl m-auto">

        <div className="flex gap-3">

          {/* Sidebar */}
          <div className="bg-amber-400 sticky top-10 p-10 w-60 h-fit">

            <h2>Brand</h2>

            <select name="brand"
            value={selectBrand}
            onChange={(e)=>handleBrand(e.target.value)}>
               {brands.map((brand, index)=>(
                <option key={index} value={brand}>{brand}</option>
               ))}
            </select>

            <h2>Category</h2>

            <select name="category"
            value={selectCategory}
            onChange={(e)=>handleCategory(e.target.value)}>
               {category.map((category, index)=>(
                <option key={index} value={category}>{category}</option>
               ))}
            </select>

          </div>

          {/* Product List */}
          <div className="bg-amber-900 p-10 flex-1">

            <h2 className="text-white mb-5">
              Products: {filterProduct.length}
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {filterProduct.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ShopPage;
