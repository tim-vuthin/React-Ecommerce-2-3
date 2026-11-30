// import React from 'react'
// import { Link } from 'react-router-dom'
// import { useNavigate } from 'react-router-dom'
// import HomePage from '../../pages/HomePage'
// import { useProduct } from '../../context/ProductContext'
// import { FaCartPlus, FaCartArrowDown } from 'react-icons/fa'

// function Navbar() {

//   const {totalItems} = useProduct();

//   return (
//     <div className='p-2 w-full h-18 bg-white z-50  shadow-lg flex justify-between items-center fixed  top-0  ' >
//       {/* navleft */}
//       <div className='w-5xl flex justify-between items-center'>

//         {/* left */}
//         <div className='flex gap-2 items-center'>
//           {/* logo */}
//           <div className='w-15 overflow-hidden rounded-full'>
//             <img className='' src="https://i.pinimg.com/736x/c7/49/93/c74993381e2b7a90713c656957336063.jpg" alt="" />
//           </div>
//           <div>
//             <span className='font-bold text-3xl '>TechShop</span>
//           </div>
//         </div>
//         {/* list menu */}
//         <ul className='list-unstyled flex gap-6'>
//           <li>
//             <Link className='text-2xl font-medium ' to="/">Home</Link>
//           </li>
//           <li>
//             <Link className='text-2xl font-medium ' to="/about">About</Link>
//           </li>
//           <li>
//             <Link className='text-2xl font-medium ' to="/products">Shop</Link>
//           </li>
//           <li>
//             <Link className='text-2xl font-medium ' to="/contact">Contact</Link>
//           </li>
//         </ul>
//       </div>

//       {/* right */}
//       <div className='flex gap-3 items-center'>
//         <div>
//           <input className='bg-gray-200 border-0 rounded-3xl font-medium text-xl p-1 px-5 placeholder:text-xl font-monospace' type="text" name="" placeholder="search product" id="" />
//         </div>
//         <div className="relative">
//             <button className="p-2 bg-gray-300 text-3xl text-blue-600 rounded-full">
//                 <FaCartArrowDown />
//             </button>

//             {/* Cart Quantity Badge */}
//             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
//                 {totalItems}
//             </span>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Navbar

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import {
    FaCartArrowDown,
    FaSearch
} from 'react-icons/fa';

function Navbar() {

    const { cartCount } = useProduct();
    const [search, setSearch] = useState('');

    return (
        <nav className="p-2 w-full h-18 bg-white z-50 shadow-lg flex justify-between items-center fixed top-0">

            {/* Navbar Left */}
            <div className="w-5xl flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="flex gap-2 items-center">

                    <div className="w-15 h-15 overflow-hidden rounded-full">
                        <img
                            className="w-full h-full object-cover"
                            src="https://i.pinimg.com/736x/c7/49/93/c74993381e2b7a90713c656957336063.jpg"
                            alt="TechShop Logo"
                        />
                    </div>

                    <span className="font-bold text-3xl">
                        TechShop
                    </span>

                </Link>

                {/* Navigation Menu */}
                <ul className="flex gap-6 items-center">

                    <li>
                        <Link className="text-xl font-medium hover:text-blue-600" to="/">
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link className="text-xl font-medium hover:text-blue-600" to="/about">
                            About
                        </Link>
                    </li>

                    <li>
                        <Link className="text-xl font-medium hover:text-blue-600" to="/products">
                            Shop
                        </Link>
                    </li>

                    <li>
                        <Link className="text-xl font-medium hover:text-blue-600" to="/contact">
                            Contact
                        </Link>
                    </li>

                </ul>

            </div>

            {/* Navbar Right */}
            <div className="flex gap-5 items-center">

                {/* Search Input */}
                <div className="flex items-center bg-gray-200 rounded-3xl px-4">

                    <FaSearch className="text-gray-500" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search product..."
                        className="bg-transparent border-0 outline-none p-2 text-lg w-48"
                    />

                </div>

                {/* Cart Button */}
                <Link to="/cart" className="relative">

                    <button className="p-3 bg-gray-200 text-2xl text-blue-600 rounded-full hover:bg-blue-100 transition">

                        <FaCartArrowDown />

                    </button>

                    {/* Cart Badge */}
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">

                            {cartCount > 99 ? '99+' : cartCount}

                        </span>
                    )}

                </Link>

            </div>

        </nav>
    );
}

export default Navbar;
