"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi, ordersApi, type UserResponse as ApiUserResponse } from '@/lib/api';
import type { CartItem, MenuItem } from '@/lib/types';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface Profile {
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AppContextType {
  // Auth
  user: User | null;
  profile: Profile | null;
  authError: string;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuthError: (error: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: MenuItem, quantity: number, serviceType: string, tableNumber?: string) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;

  // QR Table Number
  qrTableNumber: string;
  setQrTableNumber: (table: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (deliveryInfo?: { name: string; phone: string; address: string }, guestName?: string) => Promise<void>;
  refreshOrders: () => Promise<void>;
  updateOrderStatus: (orderId: string, status: string) => Promise<void>;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: CartItem[];
  total: number;
  status: string;
  serviceType: string;
  tableNumber?: string;
  deliveryInfo?: {
    name: string;
    phone: string;
    address: string;
  };
  createdAt: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const [qrTableNumber, setQrTableNumberState] = useState("");

  // Detect ?table= from QR scan URL or restore from sessionStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table')?.trim();
    if (tableParam) {
      sessionStorage.setItem('qr_table_number', tableParam);
      setQrTableNumberState(tableParam);
      return;
    }
    const savedTable = sessionStorage.getItem('qr_table_number');
    if (savedTable) {
      setQrTableNumberState(savedTable);
    }
  }, []);

  const setQrTableNumber = (table: string) => {
    setQrTableNumberState(table);
    if (typeof window !== 'undefined') {
      if (table.trim()) {
        sessionStorage.setItem('qr_table_number', table.trim());
      } else {
        sessionStorage.removeItem('qr_table_number');
      }
    }
  };

  // Initialize auth from token on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          try {
            const userData = await authApi.getCurrentUser();
            setUser({
              id: userData.id,
              email: userData.email,
              name: userData.name,
              role: userData.role,
            });
            setProfile({
              name: userData.name,
              email: userData.email,
              role: userData.role,
            });
          } catch (err) {
            // Token invalid, clear it
            localStorage.removeItem('auth_token');
          }
        }
      } catch (err) {
        console.error('Init auth error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  // Load orders when user logs in
  useEffect(() => {
    if (user) {
      loadOrders();
    } else {
      setOrders([]);
    }
  }, [user]);

  const loadOrders = async () => {
    try {
      const apiOrders = await ordersApi.getOrders();
      setOrders(apiOrders.map(order => ({
        id: order.id,
        userId: order.user_id,
        userName: order.user_name,
        items: order.items.map(item => ({
          id: item.menu_item_id,
          name: item.name,
          price: item.price_at_time,
          category: '',
          rating: 0,
          image: item.image,
          description: '',
          quantity: item.quantity,
          serviceType: order.service_type,
          tableNumber: order.table_number || undefined,
        })),
        total: order.total,
        status: order.status,
        serviceType: order.service_type,
        tableNumber: order.table_number || undefined,
        deliveryInfo: order.delivery_name ? {
          name: order.delivery_name,
          phone: order.delivery_phone || '',
          address: order.delivery_address || '',
        } : undefined,
        createdAt: order.created_at,
      })));
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  };

  // Auth functions
  const signup = async (name: string, email: string, password: string) => {
    setAuthError("");
    try {
      const response = await authApi.signup({ name, email, password });
      setUser({
        id: response.user.id,
        email: response.user.email,
        name: response.user.name,
        role: response.user.role,
      });
      setProfile({
        name: response.user.name,
        email: response.user.email,
        role: response.user.role,
      });
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    setAuthError("");
    try {
      const response = await authApi.login({ email, password });
      setUser({
        id: response.user.id,
        email: response.user.email,
        name: response.user.name,
        role: response.user.role,
      });
      setProfile({
        name: response.user.name,
        email: response.user.email,
        role: response.user.role,
      });
      return true; // Success
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "An error occurred");
      return false; // Failure - don't throw, just return false
    }
  };

  const logout = () => {
    authApi.logout();
    setUser(null);
    setProfile(null);
    setOrders([]);
  };

  // Cart functions
  const addToCart = (product: MenuItem, quantity: number, serviceType: string, tableNumber?: string) => {
    const newItem: CartItem = { ...product, quantity, serviceType };
    if (tableNumber) {
      newItem.tableNumber = tableNumber;
    }

    const existing = cart.find(item => item.id === product.id && item.serviceType === serviceType);
    if (existing) {
      setCart(cart.map(item =>
        (item.id === product.id && item.serviceType === serviceType)
          ? { ...item, quantity: item.quantity + quantity, tableNumber: tableNumber || item.tableNumber }
          : item
      ));
    } else {
      setCart([...cart, newItem]);
    }
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order functions
  const placeOrder = async (
    deliveryInfo?: { name: string; phone: string; address: string },
    guestName?: string
  ) => {
    if (cart.length === 0) {
      throw new Error('Cart is empty');
    }

    const firstItem = cart[0];

    // Map cart items to API format
    const items = cart.map(item => ({
      menu_item_id: item.id,
      quantity: item.quantity,
    }));

    const orderData = {
      items,
      service_type: firstItem.serviceType,
      table_number: firstItem.serviceType === 'Dine-in' ? firstItem.tableNumber : undefined,
      delivery_name: firstItem.serviceType === 'Online Delivery' ? deliveryInfo?.name : undefined,
      delivery_phone: firstItem.serviceType === 'Online Delivery' ? deliveryInfo?.phone : undefined,
      delivery_address: firstItem.serviceType === 'Online Delivery' ? deliveryInfo?.address : undefined,
      guest_name: !user ? guestName?.trim() || undefined : undefined,
    };

    const createdOrder = await ordersApi.createOrder(orderData);

    // Add to local orders list
    const newOrder: Order = {
      id: createdOrder.id,
      userId: createdOrder.user_id,
      userName: createdOrder.user_name,
      items: cart,
      total: createdOrder.total,
      status: createdOrder.status,
      serviceType: createdOrder.service_type,
      tableNumber: createdOrder.table_number || undefined,
      deliveryInfo: deliveryInfo,
      createdAt: createdOrder.created_at,
    };

    setOrders(prev => [...prev, newOrder]);
    clearCart();
  };

  const refreshOrders = async () => {
    await loadOrders();
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    await ordersApi.updateOrderStatus(orderId, status);
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const value: AppContextType = {
    user,
    profile,
    authError,
    isLoading,
    login,
    signup,
    logout,
    setAuthError,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    orders,
    qrTableNumber,
    setQrTableNumber,
    placeOrder,
    refreshOrders,
    updateOrderStatus,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
