import React, { useEffect, useRef } from 'react';
import { Alert, View, Text, StyleSheet, Linking, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { ThankYouScreenProps } from '../types';
import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  VALIDATION,
} from '../utils/constants';
import Button from '../components/Button';
import API_CONFIG from '../api/config';

/**
 * ThankYouScreen Component
 * Displays conditional thank you message based on rating
 * 
 * High Rating (4-5):
 * - Green success icon
 * - Positive thank you message
 * - Done button
 * 
 * Low Rating (1-3):
 * - Neutral/warning icon
 * - Apology and empathetic message
 * - Done button
 * - Contact Support CTA
 */
const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ navigation, route }) => {
  const { rating } = route.params;
  const isHighRating = rating > VALIDATION.lowRatingThreshold;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Icon scale-in animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 40,
      friction: 7,
      useNativeDriver: true,
    }).start();

    // Subtle rotation for high ratings
    if (!isHighRating) return undefined;
    const wobble = Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: -1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    wobble.start();
    return () => wobble.stop();
  }, [isHighRating]);

  /**
   * Handle done button press
   */
  const handleDone = () => {
    // This screen replaced the form, so there is nothing to pop back to: start a new form.
    // Inside a larger app, navigate home or close the modal here instead.
    navigation.replace('Feedback');
  };

  /**
   * Handle contact support press
   */
  const handleContactSupport = () => {
    // Open email or support page
    const subject = 'Feedback Follow-up';
    const body = `I recently provided feedback with a rating of ${rating} and would like to discuss further.`;
    
    Linking.openURL(
      `mailto:${API_CONFIG.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    ).catch(() => Alert.alert('No email app found', `Write to us at ${API_CONFIG.supportEmail}.`));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        {/* Content Container */}
        <Animated.View
          style={[styles.contentContainer, { opacity: fadeAnim }]}
        >
          {/* Icon */}
          <Animated.View
            style={[
              styles.iconContainer,
              {
                transform: [
                  { scale: scaleAnim },
                  {
                    rotate: rotateAnim.interpolate({
                      inputRange: [-1, 1],
                      outputRange: ['-5deg', '5deg'],
                    }),
                  },
                ],
              },
            ]}
          >
            {isHighRating ? (
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: COLORS.success + '20' },
                ]}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={100}
                  color={COLORS.success}
                />
              </View>
            ) : (
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: COLORS.warning + '20' },
                ]}
              >
                <Ionicons
                  name="alert-circle"
                  size={100}
                  color={COLORS.warning}
                />
              </View>
            )}
          </Animated.View>

          {/* Title */}
          <Animated.Text
            style={[styles.title, { opacity: fadeAnim }]}
            accessible={true}
            accessibilityRole="header"
          >
            {isHighRating
              ? 'Thank you for your feedback! 🎉'
              : 'Thank you for your feedback'}
          </Animated.Text>

          {/* Message */}
          <Animated.Text
            style={[styles.message, { opacity: fadeAnim }]}
          >
            {isHighRating
              ? "We're thrilled to hear you had a great experience! Your positive feedback motivates us to continue delivering excellent service."
              : "We're sorry to hear that your experience didn't meet your expectations. Your feedback is valuable and helps us improve. We'll work hard to do better next time."}
          </Animated.Text>

          {/* Rating Display */}
          <Animated.View
            style={[styles.ratingDisplay, { opacity: fadeAnim }]}
          >
            <Text style={styles.ratingLabel}>Your Rating:</Text>
            <View style={styles.ratingStars}>
              {Array.from({ length: 5 }, (_, index) => (
                <Ionicons
                  key={index}
                  name={index < rating ? 'star' : 'star-outline'}
                  size={24}
                  color={
                    index < rating
                      ? isHighRating
                        ? COLORS.success
                        : COLORS.error
                      : COLORS.star.unselected
                  }
                />
              ))}
            </View>
            <Text style={styles.ratingValue}>{rating} / 5</Text>
          </Animated.View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={[styles.buttonContainer, { opacity: fadeAnim }]}
        >
          {/* Contact Support button (only for low ratings) */}
          {!isHighRating && (
            <Button
              title="Contact Support"
              onPress={handleContactSupport}
              variant="outline"
              accessibilityLabel="Contact support"
              accessibilityHint="Opens email to contact support team"
              style={styles.supportButton}
            />
          )}

          {/* Done button */}
          <Button
            title="Done"
            onPress={handleDone}
            variant="primary"
            accessibilityLabel="Done"
            accessibilityHint="Returns to a new feedback form"
          />
        </Animated.View>
      </View>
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
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    justifyContent: 'space-between',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl,
  },
  iconContainer: {
    marginBottom: SPACING.xl,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    lineHeight: TYPOGRAPHY.fontSize.xxl * TYPOGRAPHY.lineHeight.tight,
  },
  message: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.relaxed,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
  },
  ratingDisplay: {
    alignItems: 'center',
    backgroundColor: COLORS.background.secondary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.md,
  },
  ratingLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
  },
  ratingStars: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  ratingValue: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
  },
  buttonContainer: {
    width: '100%',
    gap: SPACING.md,
  },
  supportButton: {
    marginBottom: SPACING.xs,
  },
});

export default ThankYouScreen;
