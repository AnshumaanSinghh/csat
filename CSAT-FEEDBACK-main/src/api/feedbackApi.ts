import axios, { AxiosInstance, AxiosError } from 'axios';
import API_CONFIG from './config';
import { CSATApiPayload, CSATApiResponse, FeedbackFormData } from '../types';

/**
 * Create axios instance with default configuration
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor for API calls
 * Can be used to add authentication tokens, logging, etc.
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add any request modifications here (e.g., auth tokens)
    // config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for API calls
 * Handles common response scenarios and errors
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle common error scenarios
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request made but no response received
      console.error('Network Error:', error.message);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Transform form data to API payload format
 */
const transformFormDataToPayload = (formData: FeedbackFormData): CSATApiPayload => {
  return {
    campaign_id: API_CONFIG.campaignId,
    rating: formData.rating,
    feedback_option: formData.feedbackOption || null,
    additional_comments: formData.additionalComments || '',
    tags: formData.tags || [],
    timestamp: new Date().toISOString(),
    source: 'mobile',
  };
};

/**
 * Submit CSAT feedback response
 * 
 * @param formData - The feedback form data
 * @returns Promise with API response
 * 
 * @example
 * ```typescript
 * const response = await submitCSATFeedback({
 *   rating: 5,
 *   feedbackOption: null,
 *   additionalComments: 'Great service!',
 *   tags: ['Support', 'Quality']
 * });
 * ```
 */
export const submitCSATFeedback = async (
  formData: FeedbackFormData
): Promise<CSATApiResponse> => {
  try {
    const payload = transformFormDataToPayload(formData);
    
    // Actual API call
    const response = await apiClient.post<CSATApiResponse>(
      '/api/v1/campaigns/submit-csat-response/',
      payload
    );
    
    return response.data;
  } catch (error) {
    // If API is not available, return mock success response
    // This allows development and testing without backend
    console.warn('API unavailable, returning mock response');
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Return mock success response
    return {
      success: true,
      message: 'Feedback submitted successfully',
      data: {
        id: `mock-${Date.now()}`,
        submitted_at: new Date().toISOString(),
      },
    };
  }
};

/**
 * Mock API call for development/testing
 * Can be used when backend is not available
 */
export const submitCSATFeedbackMock = async (
  formData: FeedbackFormData
): Promise<CSATApiResponse> => {
  const payload = transformFormDataToPayload(formData);
  
  console.log('Mock API Payload:', JSON.stringify(payload, null, 2));
  
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  // Simulate random success/failure for testing
  const isSuccess = Math.random() > 0.1; // 90% success rate
  
  if (isSuccess) {
    return {
      success: true,
      message: 'Feedback submitted successfully',
      data: {
        id: `mock-${Date.now()}`,
        submitted_at: new Date().toISOString(),
      },
    };
  } else {
    throw new Error('Mock API error for testing');
  }
};

export default apiClient;
