
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900">LUXE</h2>
            <p className="mt-2 text-sm text-gray-500">
              Premium fashion for the modern individual. Discover timeless style and exceptional quality.
            </p>
            <div className="mt-4 flex space-x-4">
              {/* Add social icons here */}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/products/women" className="text-sm text-gray-500 hover:text-gray-900">Women's Fashion</Link></li>
              <li><Link to="/products/men" className="text-sm text-gray-500 hover:text-gray-900">Men's Fashion</Link></li>
              <li><Link to="/products/new-arrivals" className="text-sm text-gray-500 hover:text-gray-900">New Arrivals</Link></li>
              <li><Link to="/products/sale" className="text-sm text-gray-500 hover:text-gray-900">Sale</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Customer Service</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900">Contact Us</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900">Size Guide</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Newsletter</h3>
            <p className="mt-4 text-sm text-gray-500">Subscribe to get special offers and updates.</p>
            <form className="mt-4 sm:flex sm:max-w-md">
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input type="email" name="email-address" id="email-address" autoComplete="email" required className="appearance-none min-w-0 w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-4 text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-gray-900 focus:border-gray-900" placeholder="Enter your email" />
              <div className="mt-3 rounded-md sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                <button type="submit" className="w-full bg-gray-900 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-base font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500 md:order-1">&copy; {new Date().getFullYear()} LUXE. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 md:order-2">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Terms of Service</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
