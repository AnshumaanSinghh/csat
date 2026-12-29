import axios, { AxiosInstance, AxiosError } from 'axios';
import API_CONFIG, { isMockApi } from './config';
import { CSATApiPayload, CSATApiResponse, FeedbackFormData } from '../types';
import { VALIDATION } from '../utils/constants';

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
export const transformFormDataToPayload = (formData: FeedbackFormData): CSATApiPayload => {
  return {
    campaign_id: API_CONFIG.campaignId,
    rating: formData.rating,
    // Someone can pick a reason, then raise the rating: the hidden reason no longer applies.
    feedback_option:
      formData.rating <= VALIDATION.lowRatingThreshold ? formData.feedbackOption || null : null,
    additional_comments: formData.additionalComments || '',
    tags: formData.tags || [],
    timestamp: new Date().toISOString(),
    source: 'mobile',
  };
};

/**
 * Stand-in response used until a real server is configured
 */
const mockResponse = async (): Promise<CSATApiResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    success: true,
    message: 'Feedback submitted successfully',
    data: {
      id: `mock-${Date.now()}`,
      submitted_at: new Date().toISOString(),
    },
  };
};

/**
 * Submit CSAT feedback response
 *
 * Rejects when a configured server fails or cannot be reached, so the form can
 * ask the customer to try again instead of losing their feedback.
 *
 * @param formData - The feedback form data
 * @returns Promise with API response
 */
export const submitCSATFeedback = async (
  formData: FeedbackFormData
): Promise<CSATApiResponse> => {
  if (isMockApi()) return mockResponse();

  const response = await apiClient.post<CSATApiResponse>(
    '/api/v1/campaigns/submit-csat-response/',
    transformFormDataToPayload(formData)
  );
  return response.data;
};

export default apiClient;
