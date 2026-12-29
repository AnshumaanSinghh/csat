import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, AccessibilityRole, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, VALIDATION } from '../utils/constants';

interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  disabled?: boolean;
  size?: number;
}

/**
 * Star Rating Component
 * Implements all rating requirements:
 * - Range: 1-5
 * - Colors: unselected (#dfdfdf), hover (#FFA500), low rating (#ff5757), high rating (#00b359)
 * - Rating is changeable after selection
 * - Accessible with screen reader support
 */
const StarRating: React.FC<StarRatingProps> = ({
  value,
  onChange,
  disabled = false,
  size = 40,
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  /**
   * Get star color based on rating value and hover state
   */
  const getStarColor = (starIndex: number): string => {
    // Show hover color when hovering (for touch, we'll use press state)
    if (hoverIndex !== null && starIndex <= hoverIndex) {
      return COLORS.star.hover;
    }

    // Show selected color when star is part of rating
    if (starIndex <= value) {
      // Low rating (1-3) vs high rating (4-5)
      return value <= VALIDATION.lowRatingThreshold
        ? COLORS.star.lowRating
        : COLORS.star.highRating;
    }

    // Unselected state
    return COLORS.star.unselected;
  };

  /**
   * Handle star press/selection
   */
  const handleStarPress = (starIndex: number) => {
    if (!disabled) {
      onChange(starIndex);
    }
  };

  /**
   * Get accessibility label for the rating
   */
  const getAccessibilityLabel = (starIndex: number): string => {
    return `${starIndex} out of ${VALIDATION.maxRating} stars`;
  };

  return (
    <View
      style={styles.container}
      accessibilityRole={'radiogroup' as AccessibilityRole}
      accessibilityLabel="Rating"
    >
      {Array.from({ length: VALIDATION.maxRating }, (_, index) => {
        const starIndex = index + 1;
        return (
          <Star
            key={starIndex}
            index={starIndex}
            isSelected={starIndex <= value}
            isChecked={starIndex === value}
            color={getStarColor(starIndex)}
            onPress={() => handleStarPress(starIndex)}
            onPressIn={() => setHoverIndex(starIndex)}
            onPressOut={() => setHoverIndex(null)}
            disabled={disabled}
            size={size}
            accessibilityLabel={getAccessibilityLabel(starIndex)}
          />
        );
      })}
    </View>
  );
};

interface StarProps {
  index: number;
  isSelected: boolean;
  isChecked: boolean;
  color: string;
  onPress: () => void;
  onPressIn: () => void;
  onPressOut: () => void;
  disabled: boolean;
  size: number;
  accessibilityLabel: string;
}

/**
 * Individual Star component with animation
 */
const Star: React.FC<StarProps> = ({
  index,
  isSelected,
  isChecked,
  color,
  onPress,
  onPressIn,
  onPressOut,
  disabled,
  size,
  accessibilityLabel,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Animate when star is selected
  useEffect(() => {
    if (isSelected) {
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isSelected]);

  const handlePress = () => {
    if (!disabled) {
      // Press animation
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 0.8,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
      onPress();
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      style={styles.starButton}
      activeOpacity={0.8}
      accessible={true}
      accessibilityRole={'radio' as AccessibilityRole}
      accessibilityLabel={accessibilityLabel}
      aria-checked={isChecked}
      accessibilityState={{ checked: isChecked, disabled }}
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Ionicons
          name={isSelected ? 'star' : 'star-outline'}
          size={size}
          color={color}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  starButton: {
    padding: SPACING.xs,
  },
});

export default StarRating;
