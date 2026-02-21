const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// User Authentication APIs
export const userAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/api/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/api/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  getProfile: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.json();
  },

  updateProfile: async (token, data) => {
    const response = await fetch(`${API_BASE_URL}/api/user/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};

// Product APIs
export const productAPI = {
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/api/product?${queryString}`);
    return response.json();
  },

  getProductById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/product/${id}`);
    return response.json();
  },

  getProductByProductId: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/api/product/by-productId/${productId}`);
    return response.json();
  }
};

// Category APIs
export const categoryAPI = {
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/api/category`);
    return response.json();
  },

  getSubcategories: async () => {
    const response = await fetch(`${API_BASE_URL}/api/subcategory`);
    return response.json();
  }
};

// Slider APIs
export const sliderAPI = {
  getSliders: async () => {
    const response = await fetch(`${API_BASE_URL}/api/slider`);
    return response.json();
  }
};

// Topbar APIs
export const topbarAPI = {
  getTopbar: async () => {
    const response = await fetch(`${API_BASE_URL}/api/topbar`);
    return response.json();
  }
};
