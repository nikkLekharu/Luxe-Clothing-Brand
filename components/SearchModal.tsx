import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';
import { Product } from '../types';
import { SearchIcon, XIcon } from './icons';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const lowerCaseQuery = query.toLowerCase();
      const filteredProducts = products.filter(
        p =>
          p.name.toLowerCase().includes(lowerCaseQuery) ||
          p.brand.toLowerCase().includes(lowerCaseQuery) ||
          p.category.toLowerCase().includes(lowerCaseQuery)
      );
      setResults(filteredProducts);
    } else {
      setResults([]);
    }
  }, [query]);
  
  useEffect(() => {
    if (!isOpen) {
        setQuery('');
        setResults([]);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-20" onClick={onClose}>
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center p-4 border-b border-gray-200">
            <SearchIcon className="w-5 h-5 text-gray-400"/>
            <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full pl-4 text-lg bg-transparent focus:outline-none"
                autoFocus
            />
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600">
                <XIcon className="w-6 h-6"/>
            </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
            {query.length > 1 && results.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                    <p>No products found for "{query}"</p>
                </div>
            )}
            {results.length > 0 && (
                <ul className="divide-y divide-gray-100">
                    {results.map(product => (
                        <li key={product.id}>
                            <Link to={`/product/${product.id}`} onClick={onClose} className="flex items-center p-4 hover:bg-gray-50">
                                <img src={product.images[0]} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                                <div className="ml-4">
                                    <p className="font-medium text-gray-800">{product.name}</p>
                                    <p className="text-sm text-gray-500">{product.category}</p>
                                </div>
                                <p className="ml-auto font-semibold text-gray-800">₹{product.price.toLocaleString()}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
             {query.length <= 1 && (
                <div className="p-8 text-center text-gray-400">
                    <p>Start typing to see product results.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
