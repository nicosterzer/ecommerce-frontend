const API_BASE_URL = 'http://localhost:5185/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  
  // Attach simulation token from localStorage if available
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    ...options,
    headers
  };
  
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }
  
  const response = await fetch(url, config);
  
  if (response.status === 204) {
    return null;
  }
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error del servidor (${response.status})`);
  }
  
  return response.json();
}

export const api = {
  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.brandId) query.append('brandId', params.brandId);
    if (params.categoryId) query.append('categoryId', params.categoryId);
    if (params.minPrice) query.append('minPrice', params.minPrice);
    if (params.maxPrice) query.append('maxPrice', params.maxPrice);
    
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return request(`/products${queryString}`);
  },
  
  getProduct: (id) => request(`/products/${id}`),
  
  createProduct: (product) => request('/products', {
    method: 'POST',
    body: product
  }),
  
  updateProduct: (id, product) => request(`/products/${id}`, {
    method: 'PUT',
    body: { ...product, id }
  }),
  
  deleteProduct: (id) => request(`/products/${id}`, {
    method: 'DELETE'
  }),
  
  // Brands
  getBrands: () => request('/brands'),
  
  // Categories
  getCategories: () => request('/categories'),
  
  // Auth
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    body: { email, password }
  })
};
