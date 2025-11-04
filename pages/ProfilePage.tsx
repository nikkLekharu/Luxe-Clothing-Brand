import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockUser } from '../data/mockData';
import { User } from '../types';
import { ChevronLeftIcon } from '../components/icons';
import DeleteAccountModal from '../components/DeleteAccountModal';

const ProfilePage: React.FC = () => {
    const [user, setUser] = useState<User>(mockUser);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<User>(mockUser);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string);
                setFormData(prev => ({...prev, profilePhoto: reader.result as string}));
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = (e: React.FormEvent) => {
        e.preventDefault();
        setUser(formData);
        setIsEditing(false);
        setPhotoPreview(null);
        alert('Profile updated successfully!');
    };

    const handleCancel = () => {
        setFormData(user);
        setIsEditing(false);
        setPhotoPreview(null);
    };

    const triggerFileSelect = () => fileInputRef.current?.click();

    const handleDeleteAccount = () => {
        console.log('Account deleted for user:', user.email);
        setIsDeleteModalOpen(false);
        // In a real app, you would make an API call to delete the user.
        // After successful deletion, redirect the user.
        alert('Your account has been successfully deleted.');
        navigate('/');
    };

    return (
        <div className="bg-gray-50">
            <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <Link to="/account" className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-700">
                        <ChevronLeftIcon className="w-5 h-5 mr-2" />
                        Back to My Account
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">Profile Details</h1>
                        {!isEditing && (
                            <button onClick={() => setIsEditing(true)} className="text-sm font-medium text-gray-600 hover:text-gray-900">
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSaveChanges}>
                        <div className="p-6 space-y-8">
                            {/* Profile Photo Section */}
                            <div>
                                <h2 className="text-lg font-medium text-gray-900">Profile Photo</h2>
                                <div className="mt-4 flex items-center space-x-6">
                                    <img 
                                        src={photoPreview || formData.profilePhoto} 
                                        alt="Profile" 
                                        className="h-24 w-24 rounded-full object-cover" 
                                    />
                                    {isEditing && (
                                        <div>
                                            <input 
                                                type="file" 
                                                ref={fileInputRef}
                                                onChange={handlePhotoChange}
                                                className="hidden" 
                                                accept="image/*" 
                                            />
                                            <button 
                                                type="button" 
                                                onClick={triggerFileSelect}
                                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                Change
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Personal Information Section */}
                            <div>
                                <h2 className="text-lg font-medium text-gray-900">Personal Information</h2>
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <input 
                                            type="text" 
                                            name="name" 
                                            id="name" 
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="mt-1 block w-full bg-white border-gray-300 rounded-md shadow-sm p-2 focus:ring-gray-500 focus:border-gray-500 disabled:bg-gray-50 disabled:cursor-not-allowed" 
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                        <input 
                                            type="email" 
                                            name="email" 
                                            id="email" 
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="mt-1 block w-full bg-white border-gray-300 rounded-md shadow-sm p-2 focus:ring-gray-500 focus:border-gray-500 disabled:bg-gray-50 disabled:cursor-not-allowed" 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {isEditing && (
                            <div className="bg-gray-50 p-6 flex justify-end space-x-4">
                                <button type="button" onClick={handleCancel} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    Cancel
                                </button>
                                <button type="submit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-700">
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                    
                    {/* Danger Zone */}
                    {!isEditing && (
                        <div className="border-t border-gray-200 p-6">
                            <h2 className="text-lg font-medium text-red-600">Danger Zone</h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Deleting your account is a permanent action and cannot be undone.
                            </p>
                            <div className="mt-4">
                                <button 
                                    type="button" 
                                    onClick={() => setIsDeleteModalOpen(true)}
                                    className="px-4 py-2 border border-red-600 rounded-md text-sm font-medium text-red-600 bg-white hover:bg-red-50"
                                >
                                    Delete Account
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <DeleteAccountModal 
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteAccount}
            />
        </div>
    );
};

export default ProfilePage;