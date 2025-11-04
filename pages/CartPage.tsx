
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PlusIcon, MinusIcon, XIcon } from '../components/icons';

const CartPage: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  
  const shippingEstimate = 50;
  const taxEstimate = cartTotal * 0.18;
  const orderTotal = cartTotal + shippingEstimate + taxEstimate;

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Shopping Cart</h1>

        <form className="mt-12 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start xl:gap-x-16">
          <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>

            {cartItems.length === 0 ? (
              <div className="bg-white p-8 text-center rounded-lg shadow-sm">
                <p className="text-lg text-gray-500">Your cart is empty.</p>
                <Link to="/" className="mt-4 inline-block bg-gray-900 border border-transparent rounded-md py-3 px-8 text-base font-medium text-white hover:bg-gray-700">
                  Continue Shopping
                </Link>
              </div>
            ) : (
            <ul role="list" className="border-t border-b border-gray-200 divide-y divide-gray-200">
              {cartItems.map((product) => (
                <li key={`${product.id}-${product.selectedSize}-${product.selectedColor}`} className="flex py-6 sm:py-10">
                  <div className="flex-shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                    />
                  </div>

                  <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-sm">
                            <Link to={`/product/${product.id}`} className="font-medium text-gray-700 hover:text-gray-800">
                              {product.name}
                            </Link>
                          </h3>
                        </div>
                        <div className="mt-1 flex text-sm">
                          <p className="text-gray-500">{product.selectedColor}</p>
                          <p className="ml-4 pl-4 border-l border-gray-200 text-gray-500">{product.selectedSize}</p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-gray-900">₹{product.price.toLocaleString()}</p>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:pr-9">
                        <label htmlFor={`quantity-${product.id}`} className="sr-only">
                          Quantity, {product.name}
                        </label>
                        <div className="flex items-center">
                            <button type="button" onClick={() => updateQuantity(product.id, product.selectedSize, product.selectedColor, product.quantity-1)} className="p-1 border rounded-l-md hover:bg-gray-100"><MinusIcon className="w-4 h-4"/></button>
                            <span className="w-10 text-center border-t border-b">{product.quantity}</span>
                            <button type="button" onClick={() => updateQuantity(product.id, product.selectedSize, product.selectedColor, product.quantity+1)} className="p-1 border rounded-r-md hover:bg-gray-100"><PlusIcon className="w-4 h-4"/></button>
                        </div>

                        <div className="absolute top-0 right-0">
                          <button type="button" onClick={() => removeFromCart(product.id, product.selectedSize, product.selectedColor)} className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Remove</span>
                            <XIcon className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            )}
          </section>

          {/* Order summary */}
          {cartItems.length > 0 && (
            <section
                aria-labelledby="summary-heading"
                className="mt-16 bg-white rounded-lg shadow-sm px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5"
            >
                <h2 id="summary-heading" className="text-lg font-medium text-gray-900">
                Order summary
                </h2>
                <dl className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-600">Subtotal</dt>
                    <dd className="text-sm font-medium text-gray-900">₹{cartTotal.toLocaleString()}</dd>
                </div>
                <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                    <dt className="flex items-center text-sm text-gray-600">
                    <span>Shipping estimate</span>
                    </dt>
                    <dd className="text-sm font-medium text-gray-900">₹{shippingEstimate.toLocaleString()}</dd>
                </div>
                <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                    <dt className="flex text-sm text-gray-600">
                    <span>Tax estimate</span>
                    </dt>
                    <dd className="text-sm font-medium text-gray-900">₹{taxEstimate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</dd>
                </div>
                <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                    <dt className="text-base font-medium text-gray-900">Order total</dt>
                    <dd className="text-base font-medium text-gray-900">₹{orderTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</dd>
                </div>
                </dl>

                <div className="mt-6">
                <Link
                    to="/checkout"
                    className="w-full bg-gray-900 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-900 text-center block"
                >
                    Checkout
                </Link>
                </div>
            </section>
          )}
        </form>
      </div>
    </div>
  );
};

export default CartPage;
