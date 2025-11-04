import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';
import { TagIcon, ClockIcon, TrendingUpIcon, ChevronRightIcon } from '../components/icons';

const heroImages = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop',
];

const HomePage: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const SectionHeader = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center space-x-3">
        {icon}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
      </div>
      <Link to="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center">
        View All <ChevronRightIcon className="w-4 h-4 ml-1" />
      </Link>
    </div>
  );

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {heroImages.map((src, index) => (
            <img
                key={src}
                src={src}
                alt="Hero background"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
            />
        ))}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Elevate Your Style
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200">
              Discover our latest collection of premium fashion for the modern individual.
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <Link to="/products/women" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700">
                Shop Women <ChevronRightIcon className="w-5 h-5 ml-2 -mr-1" />
              </Link>
              <Link to="/products/men" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700">
                Shop Men <ChevronRightIcon className="w-5 h-5 ml-2 -mr-1" />
              </Link>
            </div>
        </div>
      </div>
      
      {/* Collections Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/products/women" className="relative h-96 rounded-lg overflow-hidden group">
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all duration-300"></div>
            <img src="https://picsum.photos/seed/collection1/800/600" alt="Women's Collection" className="w-full h-full object-cover"/>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
              <h2 className="text-3xl font-bold">Women's Collection</h2>
              <p className="mt-2">Explore the latest trends</p>
            </div>
          </Link>
          <Link to="/products/men" className="relative h-96 rounded-lg overflow-hidden group">
             <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all duration-300"></div>
            <img src="https://picsum.photos/seed/collection2/800/600" alt="Men's Collection" className="w-full h-full object-cover"/>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
              <h2 className="text-3xl font-bold">Men's Collection</h2>
              <p className="mt-2">Timeless style essentials</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Product Sections */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 space-y-24">
        <section>
          <SectionHeader icon={<TagIcon className="w-7 h-7 text-gray-500" />} title="Featured Products" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader icon={<ClockIcon className="w-7 h-7 text-gray-500" />} title="New Arrivals" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {products.slice(4, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

         <section>
          <SectionHeader icon={<TrendingUpIcon className="w-7 h-7 text-gray-500" />} title="Trending Now" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {products.slice(2, 6).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;