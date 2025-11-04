import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products, mockReviews } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { StarIcon, PlusIcon, MinusIcon, HeartIcon } from '../components/icons';
import ProductCard from '../components/ProductCard';
import { Review } from '../types';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const [product, setProduct] = useState(products.find(p => p.id === productId));
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  
  // Reviews State
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === productId);
    setProduct(foundProduct);
    if (foundProduct) {
      setSelectedColor(foundProduct.colors[0] || '');
      setSelectedSize(foundProduct.sizes[0] || '');
      setMainImage(foundProduct.images[0] || '');
      setQuantity(1);
      const productReviews = mockReviews.filter(r => r.productId === foundProduct.id);
      setReviews(productReviews);
      
      // Reset review form
      setNewReviewAuthor('');
      setNewReviewRating(0);
      setHoverRating(0);
      setNewReviewComment('');
    }
  }, [productId]);

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    alert(`${quantity} x ${product.name} added to cart!`);
  };
  
  const handleToggleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewAuthor && newReviewRating > 0 && newReviewComment) {
      const newReview: Review = {
        id: `review${Date.now()}`,
        productId: product.id,
        author: newReviewAuthor,
        rating: newReviewRating,
        comment: newReviewComment,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      };
      // Note: In a real app, this would be an API call.
      // We are adding it to the mock data for demonstration.
      mockReviews.unshift(newReview); 
      setReviews(prevReviews => [newReview, ...prevReviews]);
      
      // Clear form
      setNewReviewAuthor('');
      setNewReviewRating(0);
      setHoverRating(0);
      setNewReviewComment('');
    } else {
      alert('Please fill out all fields and provide a rating.');
    }
  };

  const discountPercentage = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  
  const reviewCount = reviews.length;
  const averageRating = reviewCount > 0 ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviewCount : 0;
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
          {/* Image gallery */}
          <div className="flex flex-col-reverse">
            <div className="hidden mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
              <div className="grid grid-cols-4 gap-6">
                {product.images.map((image) => (
                  <button
                    key={image}
                    className={`relative flex items-center justify-center h-24 text-sm font-medium text-gray-900 uppercase bg-white rounded-md cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-offset-4 focus:ring-opacity-50 ${mainImage === image ? 'ring-2 ring-offset-2 ring-gray-900' : ''}`}
                    onClick={() => setMainImage(image)}
                  >
                    <span className="absolute inset-0 overflow-hidden rounded-md">
                      <img src={image} alt="" className="object-cover object-center w-full h-full" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="w-full aspect-w-1 aspect-h-1">
              <img
                src={mainImage}
                alt={product.name}
                className="object-cover object-center w-full h-full sm:rounded-lg"
              />
            </div>
          </div>

          {/* Product info */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl text-gray-900">
                ₹{product.price.toLocaleString()}
                {product.originalPrice && (
                    <span className="ml-4 text-xl text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                )}
                {discountPercentage > 0 && (
                    <span className="ml-4 text-lg font-semibold text-red-600">{discountPercentage}% OFF</span>
                )}
              </p>
            </div>
            <div className="mt-3">
              <h3 className="sr-only">Reviews</h3>
              <div className="flex items-center">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`h-5 w-5 ${i < Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="sr-only">{averageRating.toFixed(1)} out of 5 stars</p>
                <a href="#reviews" className="ml-3 text-sm font-medium text-gray-600 hover:text-gray-900">{reviewCount} reviews</a>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <div className="text-base text-gray-700 space-y-6">
                <p>{product.description}</p>
              </div>
            </div>

            <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
              {/* Colors */}
              <div>
                <h3 className="text-sm text-gray-900 font-medium">Color: <span className="text-gray-600">{selectedColor}</span></h3>
                <div className="flex items-center space-x-3 mt-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`relative rounded-full p-1 flex items-center justify-center focus:outline-none ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-900' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      <span className="sr-only">{color}</span>
                      <span aria-hidden="true" style={{ backgroundColor: color.toLowerCase().replace(' ', '') }} className="h-8 w-8 border border-black border-opacity-10 rounded-full" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm text-gray-900 font-medium">Size</h3>
                  <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">Size guide</a>
                </div>
                <div className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4 mt-4">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 ${selectedSize === size ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
                      onClick={() => setSelectedSize(size)}
                    >
                     {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quantity */}
              <div className="mt-10">
                <h3 className="text-sm text-gray-900 font-medium">Quantity</h3>
                <div className="mt-4 flex items-center">
                    <button type="button" onClick={() => setQuantity(q => Math.max(1, q-1))} className="p-2 border rounded-l-md hover:bg-gray-100"><MinusIcon className="w-5 h-5"/></button>
                    <span className="w-12 text-center border-t border-b">{quantity}</span>
                    <button type="button" onClick={() => setQuantity(q => q+1)} className="p-2 border rounded-r-md hover:bg-gray-100"><PlusIcon className="w-5 h-5"/></button>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full bg-gray-900 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-900"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full bg-white border border-gray-300 rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-500"
                >
                  Buy Now
                </button>
                 <button
                    type="button"
                    onClick={handleToggleWishlist}
                    className="sm:col-span-2 w-full flex items-center justify-center py-3 px-8 text-base font-medium text-gray-600 bg-gray-100 border border-transparent rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-500"
                  >
                    <HeartIcon className={`w-6 h-6 mr-2 ${isWishlisted ? 'text-red-500' : 'text-gray-400'}`} filled={isWishlisted} />
                    {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Customer Reviews Section */}
        <div id="reviews" className="mt-24 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
          
          <div className="mt-4 flex items-center">
            {reviewCount > 0 && (
                <>
                <p className="text-sm text-gray-700">{averageRating.toFixed(1)}<span className="sr-only"> out of 5 stars</span></p>
                <div className="ml-1 flex items-center">
                    {[...Array(5)].map((_, i) => (<StarIcon key={i} className={`h-5 w-5 flex-shrink-0 ${i < Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'}`} />))}
                </div>
                <p className="ml-3 text-sm text-gray-700">Based on {reviewCount} reviews</p>
                </>
            )}
          </div>

          <div className="mt-10 lg:grid lg:grid-cols-3 lg:gap-x-8">
              <div className="lg:col-span-1">
                <h3 className="text-lg font-medium text-gray-900">Write a review</h3>
                <p className="text-sm text-gray-500 mt-1">Share your thoughts with other customers</p>
                <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="review-author" className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" id="review-author" value={newReviewAuthor} onChange={(e) => setNewReviewAuthor(e.target.value)} className="mt-1 block w-full bg-white border border-black rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm p-2" required />
                    </div>
                    <div className="flex items-center">
                        <label className="text-sm font-medium text-gray-700 mr-4">Rating</label>
                        <div className="flex items-center" onMouseLeave={() => setHoverRating(0)}>
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} 
                                    className={`h-6 w-6 cursor-pointer ${ (hoverRating || newReviewRating) > i ? 'text-yellow-400' : 'text-gray-300'}`}
                                    onClick={() => setNewReviewRating(i + 1)}
                                    onMouseEnter={() => setHoverRating(i + 1)}
                                />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="review-comment" className="block text-sm font-medium text-gray-700">Comment</label>
                        <textarea id="review-comment" value={newReviewComment} onChange={(e) => setNewReviewComment(e.target.value)} rows={4} className="mt-1 block w-full bg-white border border-black rounded-md shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm p-2" required></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full bg-gray-900 border border-transparent rounded-md py-2 px-4 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">Submit Review</button>
                    </div>
                </form>
              </div>

              <div className="mt-12 lg:mt-0 lg:col-span-2">
                {reviews.length > 0 ? (
                    <div className="space-y-8 border-l border-gray-200 pl-8">
                        {reviews.map(review => (
                            <div key={review.id} className="flex-grow">
                                <div className="flex items-center">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (<StarIcon key={i} className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} />))}
                                    </div>
                                </div>
                                <p className="mt-4 text-base text-gray-600">{review.comment}</p>
                                <p className="mt-2 text-sm font-medium text-gray-800">{review.author}</p>
                                <p className="text-sm text-gray-500">{review.date}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="border-l border-gray-200 pl-8">
                        <p className="text-sm text-gray-500">No reviews yet. Be the first to write one!</p>
                    </div>
                )}
              </div>
          </div>
        </div>
        
        {/* You may also like */}
        <div className="mt-24">
            <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
                {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
                    <ProductCard key={p.id} product={p}/>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
