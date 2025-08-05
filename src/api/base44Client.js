import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "687f2a462b2bd46309e16e18", 
  requiresAuth: true // Ensure authentication is required for all operations
});
