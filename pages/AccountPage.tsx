import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserIcon, CubeIcon, HeartIcon, LocationMarkerIcon } from '../components/icons';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const AccountPage: React.FC = () => {
    const navigate = useNavigate();
    const { clearCart } = useCart();
    const { clearWishlist } = useWishlist();

    const accountLinks = [
        { name: 'Profile Details', description: 'Manage your account information', icon: UserIcon, to: '/account/profile' },
        { name: 'My Orders', description: 'Track and manage your orders', icon: CubeIcon, to: '/account/order/ORD1762191844742' },
        { name: 'Wishlist', description: 'View your saved items', icon: HeartIcon, to: '/wishlist' },
        { name: 'Addresses', description: 'Manage shipping addresses', icon: LocationMarkerIcon, to: '#' },
    ];

    const handleLogout = () => {
        clearCart();
        clearWishlist();
        alert('You have been successfully logged out.');
        navigate('/');
    };

    return (
        <div className="bg-gray-50">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">My Account</h1>
                
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
                    {accountLinks.map(link => (
                        <Link key={link.name} to={link.to} className="group relative bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 h-12 w-12 rounded-lg flex items-center justify-center bg-gray-100 text-gray-600">
                                    <link.icon className="h-6 w-6" />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-lg font-medium text-gray-900">
                                        <span className="absolute inset-0" aria-hidden="true"></span>
                                        {link.name}
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">{link.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-800">
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;