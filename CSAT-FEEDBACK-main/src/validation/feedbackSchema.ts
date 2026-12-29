import { z } from 'zod';
import { VALIDATION, FEEDBACK_OPTIONS } from '../utils/constants';

/**
 * Zod validation schema for the CSAT feedback form
 * Implements all validation rules specified in requirements
 */
export const feedbackSchema = z
  .object({
    // Rating is required and must be between 1-5
    rating: z
      .number({
        error: (issue) =>
          issue.input === undefined ? 'Please select a rating' : 'Rating must be a number',
      })
      .int('Rating must be a whole number')
      .min(VALIDATION.minRating, 'Rating must be at least 1')
      .max(VALIDATION.maxRating, 'Rating must be at most 5'),

    // Feedback option is conditionally required
    // Required when rating ≤ 3, otherwise can be null
    feedbackOption: z
      .enum([...FEEDBACK_OPTIONS] as [string, ...string[]])
      .nullable()
      .optional(),

    // Additional comments are optional but limited to 500 characters
    additionalComments: z
      .string()
      .max(
        VALIDATION.maxCommentLength,
        `Comments must be ${VALIDATION.maxCommentLength} characters or less`
      )
      .optional()
      .default(''),

    // Tags are optional but limited to max 3 selections
    tags: z
      .array(z.string())
      .max(VALIDATION.maxTags, `You can select up to ${VALIDATION.maxTags} tags`)
      .optional()
      .default([]),
  })
  .superRefine((data, ctx) => {
    // Custom validation: feedbackOption is required when rating ≤ 3
    if (data.rating <= VALIDATION.lowRatingThreshold && !data.feedbackOption) {
      ctx.addIssue({
        code: 'custom',
        message: 'Please select a feedback option for ratings of 3 or below',
        path: ['feedbackOption'],
      });
    }
  });

/**
 * TypeScript types inferred from the Zod schema: what the form holds while it is
 * being filled in, and what validation returns (with the defaults applied)
 */
export type FeedbackFormInput = z.input<typeof feedbackSchema>;
export type FeedbackFormValues = z.infer<typeof feedbackSchema>;
