
import React from 'react';
import { CheckCircleIcon, CubeIcon, LocationMarkerIcon, TruckIcon } from './icons';

interface OrderStepProps {
  icon: 'placed' | 'shipped' | 'delivery' | 'delivered';
  title: string;
  isActive: boolean;
  isCompleted: boolean;
}

const OrderStep: React.FC<OrderStepProps> = ({ icon, title, isActive, isCompleted }) => {
  const IconComponent = {
    placed: CheckCircleIcon,
    shipped: CubeIcon,
    delivery: TruckIcon,
    delivered: LocationMarkerIcon,
  }[icon];

  const iconColor = isActive || isCompleted ? 'text-gray-900' : 'text-gray-400';
  const textColor = isActive || isCompleted ? 'text-gray-900' : 'text-gray-500';

  return (
    <div className="flex flex-col items-center">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${isActive ? 'bg-gray-100 border-gray-900' : isCompleted ? 'bg-gray-900 text-white border-gray-900' : 'bg-gray-100 border-gray-300'}`}>
        <IconComponent className={`w-8 h-8 ${isCompleted ? 'text-white' : iconColor}`} />
      </div>
      <p className={`mt-2 text-sm font-medium text-center ${textColor}`}>{title}</p>
    </div>
  );
};

export default OrderStep;
