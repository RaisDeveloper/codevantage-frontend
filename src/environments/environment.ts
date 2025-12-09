// Environment configuration for the Angular application
export const environment = {
  production: false,                  // Flag to indicate development (false) or production (true)
  apiUrl: 'http://localhost:8080/api' // Base URL for all backend API calls
};

// Centralized object for all API endpoints
export const endpoints = {
  // User management endpoints
  Login: environment.apiUrl + '/auth/login',   // Full URL for login API
  Register: environment.apiUrl + '/auth/register' // Full URL for register API
  
};
