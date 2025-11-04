
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group relative">
      <div className="w-full aspect-w-3 aspect-h-4 bg-gray-200 rounded-md overflow-hidden group-hover:opacity-75">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-center object-cover"
        />
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-500">
            {product.brand}
          </h3>
          <p className="mt-1 text-base font-medium text-gray-900">{product.name}</p>
        </div>
        <div className="text-right">
            <p className="text-base font-medium text-gray-900">₹{product.price.toLocaleString()}</p>
            {product.originalPrice && (
                <p className="text-sm line-through text-gray-400">₹{product.originalPrice.toLocaleString()}</p>
            )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
