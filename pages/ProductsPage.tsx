
import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';

const ProductsPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  
  // In a real app, you would filter products based on the category
  const displayedProducts = products;
  
  const categoryTitle = category ? category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'All Products';

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200 pb-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">{categoryTitle}</h1>
          <p className="mt-4 text-base text-gray-500">
            Browse our curated collection of high-quality fashion items.
          </p>
        </div>

        <div className="pt-12 lg:grid lg:grid-cols-4 lg:gap-x-8">
          <aside>
            <h2 className="sr-only">Filters</h2>
            
            {/* Filter Section (UI Only) */}
            <div className="hidden lg:block">
              <h3 className="sr-only">Categories</h3>
              <form className="divide-y divide-gray-200 space-y-10">
                <div>
                  <fieldset>
                    <legend className="block text-sm font-medium text-gray-900">
                      Price
                    </legend>
                    <div className="pt-6 space-y-3">
                      {/* Price filter UI */}
                    </div>
                  </fieldset>
                </div>
                <div className="pt-10">
                  <fieldset>
                    <legend className="block text-sm font-medium text-gray-900">
                      Color
                    </legend>
                    <div className="pt-6 space-y-3">
                      {/* Color filter UI */}
                    </div>
                  </fieldset>
                </div>
                <div className="pt-10">
                  <fieldset>
                    <legend className="block text-sm font-medium text-gray-900">
                      Size
                    </legend>
                    <div className="pt-6 space-y-3">
                      {/* Size filter UI */}
                    </div>
                  </fieldset>
                </div>
              </form>
            </div>
          </aside>
          
          <main className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
              {displayedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
