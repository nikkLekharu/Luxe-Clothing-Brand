export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export enum OrderStatus {
  Placed = 'Order Placed',
  Shipped = 'Shipped',
  OutOfDelivery = 'Out for Delivery',
  Delivered = 'Delivered'
}

export interface Order {
  id: string;
  status: OrderStatus;
  items: CartItem[];
  shippingAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
  };
  summary: {
    subtotal: number;
    tax: number;
    shipping: number;
    total: number;
  };
  placedDate: string;
}

export interface User {
  name: string;
  email: string;
  profilePhoto: string;
}
