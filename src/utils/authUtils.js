
export const isUserLoggedIn = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};


export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};


export const getAuthToken = () => {
  return localStorage.getItem('token');
};


export const requireAuth = (navigate, redirectPath = null) => {
  if (!isUserLoggedIn()) {
    if (redirectPath) {
      localStorage.setItem('redirectAfterLogin', redirectPath);
    }
    navigate('/auth');
    return false;
  }
  return true;
};


export const handleProtectedAction = (callback, openAuthModal) => {
  if (!isUserLoggedIn()) {
    openAuthModal();
    return;
  }
  callback();
};


export const logoutUser = (navigate) => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('redirectAfterLogin');
  navigate('/');
};

export const handlePostLoginRedirect = (navigate) => {
  const redirectPath = localStorage.getItem('redirectAfterLogin');
  if (redirectPath) {
    localStorage.removeItem('redirectAfterLogin');
    navigate(redirectPath);
  } else {
    navigate('/dashboard');
  }
};
