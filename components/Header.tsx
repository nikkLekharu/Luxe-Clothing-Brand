import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { SearchIcon, HeartIcon, ShoppingBagIcon, UserIcon } from './icons';
import SearchModal from './SearchModal';

const Header: React.FC = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string => 
    `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`;

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 w-full border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-bold tracking-tight text-gray-900">
                LUXE
              </Link>
              <nav className="hidden md:flex items-center space-x-6">
                <NavLink to="/products/women" className={navLinkClasses}>Women</NavLink>
                <NavLink to="/products/men" className={navLinkClasses}>Men</NavLink>
                <NavLink to="/products/new-arrivals" className={navLinkClasses}>New Arrivals</NavLink>
                <NavLink to="/products/sale" className={navLinkClasses}>Sale</NavLink>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setIsSearchOpen(true)} className="text-gray-500 hover:text-gray-900">
                <SearchIcon className="h-6 w-6" />
              </button>
              <div className="hidden md:flex items-center space-x-4">
                <Link to="/wishlist" className="relative text-gray-500 hover:text-gray-900">
                  <HeartIcon className="h-6 w-6" />
                  {wishlistCount > 0 && (
                     <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 bg-gray-900 text-white text-xs rounded-full">
                        {wishlistCount}
                     </span>
                  )}
                </Link>
                <Link to="/account" className="text-gray-500 hover:text-gray-900">
                  <UserIcon className="h-6 w-6" />
                </Link>
              </div>
              <Link to="/cart" className="relative text-gray-500 hover:text-gray-900">
                <ShoppingBagIcon className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 bg-gray-900 text-white text-xs rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;
