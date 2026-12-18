const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TOKEN_KEY = 'buyhoreca_admin_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const adminApi = {
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request('/auth/me'),
  getDashboard: () => request('/dashboard'),
  getCategories: () => request('/categories'),
  createCategory: (payload) =>
    request('/categories', { method: 'POST', body: JSON.stringify(payload) }),
  deleteCategory: (id) =>
    request(`/categories/${id}`, { method: 'DELETE' }),
  getProducts: (query = '') => request(`/products${query}`),
  createProduct: (payload) =>
    request('/products', { method: 'POST', body: JSON.stringify(payload) }),
  deleteProduct: (id) =>
    request(`/products/${id}`, { method: 'DELETE' }),
  getOrders: () => request('/orders'),
  updateOrderStatus: (id, status) =>
    request(`/orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getQuotes: () => request('/quotes'),
  updateQuote: (id, payload) =>
    request(`/quotes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteQuote: (id) =>
    request(`/quotes/${id}`, { method: 'DELETE' }),
  getBrands: () => request('/brands'),
  createBrand: (payload) =>
    request('/brands', { method: 'POST', body: JSON.stringify(payload) }),
  deleteBrand: (id) =>
    request(`/brands/${id}`, { method: 'DELETE' }),
  getContent: () => request('/content'),
};
