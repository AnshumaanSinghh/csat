import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  AccessibilityRole,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/constants';
import { FeedbackOption } from '../types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface FeedbackOptionItemProps {
  option: FeedbackOption;
  isSelected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

/**
 * Individual Feedback Option Item with radio button style
 */
const FeedbackOptionItem: React.FC<FeedbackOptionItemProps> = ({
  option,
  isSelected,
  onPress,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        { transform: [{ scale: scaleAnim }] },
        styles.optionItem,
        isSelected && styles.optionItemSelected,
      ]}
      accessible={true}
      accessibilityRole={'radio' as AccessibilityRole}
      accessibilityLabel={option}
      aria-checked={isSelected}
      accessibilityState={{ checked: isSelected, disabled }}
    >
      <View
        style={[
          styles.radioButton,
          isSelected && styles.radioButtonSelected,
        ]}
      >
        {isSelected && (
          <Ionicons
            name="checkmark-circle"
            size={24}
            color={COLORS.primary}
          />
        )}
        {!isSelected && (
          <View style={styles.radioButtonInner} />
        )}
      </View>
      <Text
        style={[
          styles.optionText,
          isSelected && styles.optionTextSelected,
        ]}
      >
        {option}
      </Text>
    </AnimatedTouchable>
  );
};

interface FeedbackOptionsProps {
  options: readonly FeedbackOption[];
  selectedOption: FeedbackOption | null;
  onOptionSelect: (option: FeedbackOption) => void;
  disabled?: boolean;
  error?: string;
}

/**
 * Feedback Options Component
 * Single-select radio button group for negative feedback reasons
 * Only shown when rating ≤ 3
 */
const FeedbackOptions: React.FC<FeedbackOptionsProps> = ({
  options,
  selectedOption,
  onOptionSelect,
  disabled = false,
  error,
}) => {
  return (
    <View
      style={styles.container}
      accessibilityRole={'radiogroup' as AccessibilityRole}
      accessibilityLabel="What went wrong?"
    >
      {options.map((option) => (
        <FeedbackOptionItem
          key={option}
          option={option}
          isSelected={selectedOption === option}
          onPress={() => onOptionSelect(option)}
          disabled={disabled}
        />
      ))}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.background.secondary,
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 56, // Accessibility touch target
  },
  optionItemSelected: {
    backgroundColor: COLORS.background.primary,
    borderColor: COLORS.primary,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    // Selected state handled by icon
  },
  radioButtonInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border.medium,
  },
  optionText: {
    flex: 1,
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.regular,
    color: COLORS.text.primary,
    lineHeight: TYPOGRAPHY.fontSize.md * TYPOGRAPHY.lineHeight.normal,
  },
  optionTextSelected: {
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.text.primary,
  },
  errorText: {
    marginTop: SPACING.xs,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.error,
    paddingHorizontal: SPACING.md,
  },
});

export default FeedbackOptions;
