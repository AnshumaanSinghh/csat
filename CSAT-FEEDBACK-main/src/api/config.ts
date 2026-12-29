/**
 * API Configuration
 * Set EXPO_PUBLIC_API_URL (for example in a local .env file) or change the
 * placeholder below. Values here ship inside the app, so never put secrets in them.
 */
const PLACEHOLDER_URL = 'https://api.example.com';

const API_CONFIG = {
  baseURL: process.env.EXPO_PUBLIC_API_URL || PLACEHOLDER_URL,
  timeout: 10000,
  campaignId: 123, // Default campaign ID
  supportEmail: 'support@example.com', // Replace with your support address
};

/** True until a real server is configured. Only then are responses mocked. */
export const isMockApi = (): boolean => API_CONFIG.baseURL === PLACEHOLDER_URL;

export default API_CONFIG;
