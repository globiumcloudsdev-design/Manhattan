export const API_ENDPOINTS = {
  // Auth
  auth: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    ME: '/api/auth/me',
  },

  // Items
  items: {
    BASE: '/api/admin/items',
    GET_ALL: '/api/admin/items',
    GET_RECENT: '/api/admin/items/recent',
    CREATE: '/api/admin/items',
    GET_BY_ID: (id: string) => `/api/admin/items/${id}`,
    UPDATE: (id: string) => `/api/admin/items/${id}`,
    DELETE: (id: string) => `/api/admin/items/${id}`,
  },

  // Categories
  categories: {
    BASE: '/api/admin/categories',
    GET_ALL: '/api/admin/categories',
    GET_RECENT: '/api/admin/categories/recent',
    CREATE: '/api/admin/categories',
    GET_BY_ID: (id: string) => `/api/admin/categories/${id}`,
    UPDATE: (id: string) => `/api/admin/categories/${id}`,
    DELETE: (id: string) => `/api/admin/categories/${id}`,
  },

  // Dashboard Stats
  stats: {
    DASHBOARD: '/api/admin/stats',
  },

  // Cart
  cart: {
    BASE: '/api/cart',
    GET: '/api/cart',
    UPDATE: '/api/cart',
  },

  // Products (Public)
  products: {
    BASE: '/api/products',
    GET_ALL: '/api/products',
  },
} as const;

export default API_ENDPOINTS;