import { NativeStackScreenProps } from '@react-navigation/native-stack';

/**
 * Root navigation stack parameter list
 * Defines the navigation structure and parameters for each screen
 */
export type RootStackParamList = {
  Feedback: undefined;
  ThankYou: { rating: number };
};

/**
 * Screen props types for type-safe navigation
 */
export type FeedbackScreenProps = NativeStackScreenProps<RootStackParamList, 'Feedback'>;
export type ThankYouScreenProps = NativeStackScreenProps<RootStackParamList, 'ThankYou'>;

/**
 * Feedback options available when rating is 3 or below
 */
export type FeedbackOption = 
  | 'Poor customer service'
  | 'Late delivery'
  | 'Product quality issues';

/**
 * Default available tags for selection
 */
export type DefaultTag = 'Support' | 'Quality' | 'Delivery' | 'Pricing' | 'Service';

/**
 * Form data structure for the feedback form
 */
export interface FeedbackFormData {
  rating: number;
  feedbackOption: FeedbackOption | null;
  additionalComments: string;
  tags: string[];
}

/**
 * API payload structure for submitting CSAT response
 */
export interface CSATApiPayload {
  campaign_id: number;
  rating: number;
  feedback_option: string | null;
  additional_comments: string;
  tags: string[];
  timestamp: string;
  source: 'mobile';
}

/**
 * API response structure
 */
export interface CSATApiResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    submitted_at: string;
  };
}
