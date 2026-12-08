
import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';


import { ProductDATA } from '../data/API';

// Create Context
export const ProductContext = createContext({});

// Provider
function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [cart, setCart] = useState([]);

   const [selectBrand, setSelectBrand] = useState("All");
   const [selectCategory, setSelectCategory] = useState("All");

    const filterProduct = products.filter((product) => {

    const BrandMatch =
        selectBrand === "All" ||
        product.brand === selectBrand;

    const CategoryMatch =
        selectCategory === "All" ||
        product.category === selectCategory;

    return BrandMatch && CategoryMatch;

});

    // const GetProducts = async () => {

    //     try {
    //         setLoading(true);
    //         setError("");

    //         const response = await fetch(ProductDATA);

    //         if (!response.ok) {
    //             throw new Error("Failed to fetch products");
    //         }

    //         const data = await response.json();

    //         setProducts(data);

    //     } catch (error) {

    //         setError(error.message);

    //     } finally {

    //         setLoading(false);

    //     }
    // };

    const GetProducts = async () => {
    try {
        setLoading(true);
        setError("");

        // Get products directly from your array
        setProducts(ProductDATA);

    } catch (error) {
        setError(error.message);

    } finally {
        setLoading(false);
    }
};

    const addToCart = (product) => {

        if (product.quantity <= 0) return;

        setCart((prevCart) => {

            const existingProduct = prevCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {

                return prevCart.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            cartQuantity: Math.min(
                                item.cartQuantity + 1,
                                product.quantity
                            )
                        }
                        : item
                );
            }

            return [
                ...prevCart,
                {
                    ...product,
                    cartQuantity: 1
                }
            ];
        });
    };

    const removeFromCart = (productId) => {

        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== productId)
        );

    };

    const increaseQuantity = (productId) => {

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId
                    ? {
                        ...item,
                        cartQuantity: Math.min(
                            item.cartQuantity + 1,
                            item.quantity
                        )
                    }
                    : item
            )
        );

    };


    const decreaseQuantity = (productId) => {

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId
                    ? {
                        ...item,
                        cartQuantity: Math.max(
                            item.cartQuantity - 1,
                            1
                        )
                    }
                    : item
            )
        );

    };

    const clearCart = () => {

        setCart([]);

    };


    const cartTotal = cart.reduce(
        (total, item) =>
            total + item.price * item.cartQuantity,
        0
    );

   

    const cartCount = cart.reduce(
        (total, item) =>
            total + item.cartQuantity,
        0
    );

   
    useEffect(() => {

        GetProducts();

    }, []);


    return (

        <ProductContext.Provider
            value={{

                // Products
                products,
                setProducts,
                loading,
                error,
                GetProducts,

                // Cart
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,

                // Calculations
                cartTotal,
                cartCount,

                // filter
                selectBrand,
                setSelectBrand,
                selectCategory,
                setSelectCategory,
                filterProduct,

            }}
        >

            {children}

        </ProductContext.Provider>

    );
}

export default ProductProvider;

export const useProduct = () => {

    return useContext(ProductContext);

};
