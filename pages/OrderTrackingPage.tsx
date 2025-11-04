
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockOrder } from '../data/mockData';
import { OrderStatus } from '../types';
import OrderStep from '../components/OrderStep';
import { ChevronLeftIcon } from '../components/icons';

const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const order = mockOrder; // In a real app, fetch order by orderId

  if (!order) {
    return <div className="text-center py-20">Order not found.</div>;
  }
  
  const statusSteps: OrderStatus[] = [OrderStatus.Placed, OrderStatus.Shipped, OrderStatus.OutOfDelivery, OrderStatus.Delivered];
  const currentStatusIndex = statusSteps.indexOf(order.status);

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/account" className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 mb-4">
            <ChevronLeftIcon className="w-5 h-5 mr-2" />
            Back to My Account
        </Link>
        <div className="bg-white shadow-sm rounded-lg">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Order #{order.id}</h1>
            <p className="mt-1 text-sm text-gray-500">Placed on {order.placedDate}</p>
          </div>

          <div className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Status</h2>
            <div className="flex justify-between items-start relative">
                <div className="absolute top-8 left-0 w-full h-0.5 bg-gray-200" aria-hidden="true">
                    <div className="absolute h-full bg-gray-900" style={{width: `${(currentStatusIndex / (statusSteps.length -1)) * 100}%`}}></div>
                </div>
                {statusSteps.map((status, index) => (
                    <div key={status} className="flex-1 relative">
                        <OrderStep
                            icon={
                                status === OrderStatus.Placed ? 'placed' :
                                status === OrderStatus.Shipped ? 'shipped' :
                                status === OrderStatus.OutOfDelivery ? 'delivery' : 'delivered'
                            }
                            title={status}
                            isActive={index === currentStatusIndex}
                            isCompleted={index < currentStatusIndex}
                        />
                    </div>
                ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 border-t border-gray-200">
            {/* Items */}
            <div className="md:col-span-2">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Items</h2>
                <ul className="space-y-4">
                {order.items.map(item => (
                    <li key={item.id} className="flex items-start space-x-4">
                    <img src={item.images[0]} alt={item.name} className="w-20 h-20 rounded-md object-cover"/>
                    <div className="flex-1">
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-500">Size: {item.selectedSize} &bull; Color: {item.selectedColor}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-gray-800">₹{item.price.toLocaleString()}</p>
                    </li>
                ))}
                </ul>
            </div>
            {/* Summary & Address */}
            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Shipping Address</h2>
                    <address className="not-italic text-sm text-gray-600 space-y-1">
                        <p className="font-semibold">{order.shippingAddress.name}</p>
                        <p>{order.shippingAddress.street}</p>
                        <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                        <p>Phone: {order.shippingAddress.phone}</p>
                    </address>
                </div>
                 <div>
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
                    <dl className="text-sm space-y-2">
                        <div className="flex justify-between"><dt className="text-gray-600">Subtotal</dt><dd>₹{order.summary.subtotal.toLocaleString()}</dd></div>
                        <div className="flex justify-between"><dt className="text-gray-600">Tax</dt><dd>₹{order.summary.tax.toLocaleString()}</dd></div>
                        <div className="flex justify-between"><dt className="text-gray-600">Shipping</dt><dd>₹{order.summary.shipping.toLocaleString()}</dd></div>
                        <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-base text-gray-900"><dt>Total</dt><dd>₹{order.summary.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</dd></div>
                    </dl>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
