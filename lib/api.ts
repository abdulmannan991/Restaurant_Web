// API Client for Backend Communication

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Helper to get auth token from cookie
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('auth_token');
  return token;
}

// Helper to set auth token
function setAuthToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
}

// Generic fetch wrapper with auth handling
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

// ============ Auth API ============
export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserResponse {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface AuthResponse {
  token: string;
  user: UserResponse;
}

export const authApi = {
  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    const response = await fetchApi<AuthResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    setAuthToken(response.token);
    return response;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await fetchApi<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    setAuthToken(response.token);
    return response;
  },

  logout: () => {
    setAuthToken(null);
  },

  getCurrentUser: async (): Promise<UserResponse> => {
    return fetchApi<UserResponse>('/api/auth/me');
  },
};

// ============ Menu API ============
export interface MenuItemCreate {
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
  discount?: number;
}

export interface MenuItemUpdate {
  name?: string;
  price?: number;
  category?: string;
  rating?: number;
  image?: string;
  description?: string;
  discount?: number;
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
  discount?: number;
  created_at?: string;
}

export const menuApi = {
  getMenuItems: async (category?: string): Promise<MenuItem[]> => {
    const params = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return fetchApi<MenuItem[]>(`/api/menu${params}`);
  },

  getMenuItem: async (id: number): Promise<MenuItem> => {
    return fetchApi<MenuItem>(`/api/menu/${id}`);
  },

  createMenuItem: async (data: MenuItemCreate): Promise<MenuItem> => {
    return fetchApi<MenuItem>('/api/menu', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateMenuItem: async (id: number, data: MenuItemUpdate): Promise<MenuItem> => {
    return fetchApi<MenuItem>(`/api/menu/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteMenuItem: async (id: number): Promise<void> => {
    return fetchApi<void>(`/api/menu/${id}`, {
      method: 'DELETE',
    });
  },
};

// ============ Orders API ============
export interface OrderItemCreate {
  menu_item_id: number;
  quantity: number;
}

export interface OrderCreate {
  items: OrderItemCreate[];
  service_type: string;
  table_number?: string;
  delivery_name?: string;
  delivery_phone?: string;
  delivery_address?: string;
  guest_name?: string;
}

export interface OrderItem {
  id: number;
  order_id: string;
  menu_item_id: number;
  name: string;
  quantity: number;
  price_at_time: number;
  discount_at_time?: number;
  image: string;
}

export interface Order {
  id: string;
  user_id: string;
  user_name: string;
  total: number;
  status: 'pending' | 'completed' | 'preparing' | 'delivered' | 'cancelled';
  service_type: string;
  table_number?: string;
  delivery_name?: string;
  delivery_phone?: string;
  delivery_address?: string;
  created_at: string;
  items: OrderItem[];
}

export const ordersApi = {
  getOrders: async (): Promise<Order[]> => {
    return fetchApi<Order[]>('/api/orders');
  },

  createOrder: async (data: OrderCreate): Promise<Order> => {
    return fetchApi<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateOrderStatus: async (orderId: string, status: string): Promise<Order> => {
    return fetchApi<Order>(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};

// ============ Contact API ============
export interface ContactMessageCreate {
  name: string;
  email: string;
  message: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export const contactApi = {
  sendMessage: async (data: ContactMessageCreate): Promise<ContactMessage> => {
    return fetchApi<ContactMessage>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getMessages: async (): Promise<ContactMessage[]> => {
    return fetchApi<ContactMessage[]>('/api/contact');
  },

  deleteMessage: async (id: number): Promise<void> => {
    return fetchApi<void>(`/api/contact/${id}`, {
      method: 'DELETE',
    });
  },
};
