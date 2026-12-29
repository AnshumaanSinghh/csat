import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  AccessibilityRole,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';

import { FeedbackScreenProps, FeedbackOption } from '../types';
import { feedbackSchema, FeedbackFormInput, FeedbackFormValues } from '../validation/feedbackSchema';
import { submitCSATFeedback } from '../api/feedbackApi';
import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  VALIDATION,
  DEFAULT_TAGS,
  FEEDBACK_OPTIONS,
} from '../utils/constants';

import Button from '../components/Button';
import StarRating from '../components/StarRating';
import FeedbackOptions from '../components/FeedbackOptions';
import TagSelector from '../components/TagSelector';

const SUBMIT_ERROR = 'We could not send your feedback. Please check your connection and try again.';

/**
 * FeedbackScreen Component
 * Main screen for collecting CSAT feedback
 * Implements all requirements in strict order:
 * 1. Header (title, subtitle, close button)
 * 2. Star Rating (1-5)
 * 3. Feedback Options (conditional on rating ≤ 3)
 * 4. Additional Comments (textarea)
 * 5. Tag Selection (chips)
 * 6. Submit Button
 */
const FeedbackScreen: React.FC<FeedbackScreenProps> = ({ navigation }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Animate on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Initialize form with react-hook-form and zod validation
  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm<FeedbackFormInput, unknown, FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    mode: 'onChange',
    defaultValues: {
      rating: 0,
      feedbackOption: null,
      additionalComments: '',
      tags: [],
    },
  });

  // Watch rating to show/hide feedback options
  const currentRating = watch('rating');
  const currentComments = watch('additionalComments');
  const showFeedbackOptions = currentRating > 0 && currentRating <= VALIDATION.lowRatingThreshold;

  /**
   * Handle form submission
   */
  const onSubmit = async (data: FeedbackFormValues) => {
    try {
      setIsSubmitting(true);
      setSubmitError('');

      // Submit feedback to API
      const response = await submitCSATFeedback({
        rating: data.rating,
        feedbackOption: (data.feedbackOption as FeedbackOption) || null,
        additionalComments: data.additionalComments || '',
        tags: data.tags || [],
      });

      if (response.success) {
        // Navigate to ThankYou screen with rating
        navigation.replace('ThankYou', { rating: data.rating });
      } else {
        setSubmitError(SUBMIT_ERROR);
      }
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitError(SUBMIT_ERROR);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle close button press
   */
  const handleClose = () => {
    // The form is the first screen here, so there may be nothing to go back to.
    const discard = () => {
      setSubmitError('');
      reset();
      if (navigation.canGoBack()) navigation.goBack();
    };
    const title = 'Discard feedback?';
    const message = 'Are you sure you want to close without submitting your feedback?';

    // Alert.alert does nothing on the web.
    if (Platform.OS === 'web') {
      if (window.confirm(`${title} ${message}`)) discard();
      return;
    }
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: discard },
    ]);
  };

  /**
   * Calculate remaining characters for comments
   */
  const remainingChars = VALIDATION.maxCommentLength - (currentComments?.length || 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <View style={styles.headerContent}>
            <View style={styles.headerTextContainer}>
              <Text
                style={styles.headerTitle}
                accessible={true}
                accessibilityRole={'header' as AccessibilityRole}
              >
                How was your experience?
              </Text>
              <Text style={styles.headerSubtitle}>
                Your feedback helps us improve our service
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={styles.closeButton}
              accessible={true}
              accessibilityRole={'button' as AccessibilityRole}
              accessibilityLabel="Close feedback form"
              accessibilityHint="Discards your feedback and closes the form"
            >
              <Ionicons name="close" size={28} color={COLORS.text.primary} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Star Rating Section */}
          <Animated.View
            style={[
              styles.section,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>
              Rating <Text style={styles.required}>*</Text>
            </Text>
            <Controller
              control={control}
              name="rating"
              render={({ field: { value, onChange } }) => (
                <StarRating
                  value={value}
                  onChange={onChange}
                  disabled={isSubmitting}
                />
              )}
            />
            {errors.rating && (
              <Text style={styles.errorText}>{errors.rating.message}</Text>
            )}
          </Animated.View>

          {/* Feedback Options Section (Conditional) */}
          {showFeedbackOptions && (
            <Animated.View
              style={[
                styles.section,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <Text style={styles.sectionTitle}>
                What went wrong? <Text style={styles.required}>*</Text>
              </Text>
              <Controller
                control={control}
                name="feedbackOption"
                render={({ field: { value, onChange } }) => (
                  <FeedbackOptions
                    options={FEEDBACK_OPTIONS}
                    selectedOption={value as FeedbackOption | null}
                    onOptionSelect={(option: FeedbackOption) => onChange(option)}
                    disabled={isSubmitting}
                    error={errors.feedbackOption?.message}
                  />
                )}
              />
            </Animated.View>
          )}

          {/* Additional Comments Section */}
          <Animated.View
            style={[
              styles.section,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Additional Comments</Text>
              <Text style={styles.optionalText}>(Optional)</Text>
            </View>
            <Controller
              control={control}
              name="additionalComments"
              render={({ field: { value, onChange, onBlur } }) => (
                <View>
                  <TextInput
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder="Tell us more about your experience..."
                    placeholderTextColor={COLORS.text.secondary}
                    multiline
                    numberOfLines={4}
                    maxLength={VALIDATION.maxCommentLength}
                    style={[
                      styles.textInput,
                      errors.additionalComments && styles.textInputError,
                    ]}
                    editable={!isSubmitting}
                    textAlignVertical="top"
                    accessible={true}
                    accessibilityLabel="Additional comments text input"
                    accessibilityHint={`Optional. Maximum ${VALIDATION.maxCommentLength} characters`}
                  />
                  <View style={styles.characterCount}>
                    <Text
                      style={[
                        styles.characterCountText,
                        remainingChars < 50 && styles.characterCountWarning,
                      ]}
                    >
                      {remainingChars} characters remaining
                    </Text>
                  </View>
                </View>
              )}
            />
            {errors.additionalComments && (
              <Text style={styles.errorText}>
                {errors.additionalComments.message}
              </Text>
            )}
          </Animated.View>

          {/* Tag Selection Section */}
          <Animated.View
            style={[
              styles.section,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Select Tags</Text>
              <Text style={styles.optionalText}>
                (Optional, max {VALIDATION.maxTags})
              </Text>
            </View>
            <Controller
              control={control}
              name="tags"
              render={({ field: { value, onChange } }) => (
                <TagSelector
                  selectedTags={value || []}
                  onTagsChange={onChange}
                  availableTags={[...DEFAULT_TAGS]}
                  maxTags={VALIDATION.maxTags}
                  disabled={isSubmitting}
                  error={errors.tags?.message}
                />
              )}
            />
          </Animated.View>

          {/* Submit Button */}
          <Animated.View
            style={[
              styles.submitSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {submitError !== '' && (
              <Text style={styles.submitError} accessibilityRole="alert" accessibilityLiveRegion="polite">
                {submitError}
              </Text>
            )}
            <Button
              title="Submit Feedback"
              onPress={handleSubmit(onSubmit)}
              disabled={!isValid || isSubmitting || currentRating === 0}
              loading={isSubmitting}
              accessibilityLabel="Submit feedback"
              accessibilityHint="Submits your feedback and rating"
            />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.light,
    backgroundColor: COLORS.background.primary,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerTextContainer: {
    flex: 1,
    marginRight: SPACING.md,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    lineHeight: TYPOGRAPHY.fontSize.xl * TYPOGRAPHY.lineHeight.tight,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
    lineHeight: TYPOGRAPHY.fontSize.sm * TYPOGRAPHY.lineHeight.normal,
  },
  closeButton: {
    padding: SPACING.xs,
    marginTop: -SPACING.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  required: {
    color: COLORS.error,
  },
  optionalText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
    marginLeft: SPACING.xs,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: COLORS.border.medium,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.primary,
    minHeight: 120,
    backgroundColor: COLORS.background.primary,
  },
  textInputError: {
    borderColor: COLORS.error,
  },
  characterCount: {
    marginTop: SPACING.xs,
    alignItems: 'flex-end',
  },
  characterCountText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.text.secondary,
  },
  characterCountWarning: {
    color: COLORS.warningText,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  errorText: {
    marginTop: SPACING.xs,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.error,
  },
  submitError: {
    marginBottom: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.error,
    textAlign: 'center',
  },
  submitSection: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
  },
});

export default FeedbackScreen;
