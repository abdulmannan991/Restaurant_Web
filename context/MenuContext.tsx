"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { menuApi, type MenuItem as ApiMenuItem } from '@/lib/api';

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
  discount?: number;
}

interface MenuContextType {
  menuItems: MenuItem[];
  loading: boolean;
  error: string | null;
  refreshMenu: () => Promise<void>;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (item: MenuItem) => Promise<void>;
  deleteMenuItem: (id: number) => Promise<void>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMenuItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const items = await menuApi.getMenuItems();
      setMenuItems(items);
    } catch (err) {
      console.error('Failed to load menu items:', err);
      setError(err instanceof Error ? err.message : 'Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenuItems();
  }, []);

  const refreshMenu = async () => {
    await loadMenuItems();
  };

  const addMenuItem = async (item: Omit<MenuItem, 'id'>) => {
    const newItem = await menuApi.createMenuItem(item);
    setMenuItems(prev => [...prev, newItem]);
  };

  const updateMenuItem = async (item: MenuItem) => {
    const updated = await menuApi.updateMenuItem(item.id, {
      name: item.name,
      price: item.price,
      category: item.category,
      rating: item.rating,
      image: item.image,
      description: item.description,
      discount: item.discount,
    });
    setMenuItems(prev => prev.map(i => i.id === updated.id ? updated : i));
  };

  const deleteMenuItem = async (id: number) => {
    await menuApi.deleteMenuItem(id);
    setMenuItems(prev => prev.filter(i => i.id !== id));
  };

  const value: MenuContextType = {
    menuItems,
    loading,
    error,
    refreshMenu,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}
