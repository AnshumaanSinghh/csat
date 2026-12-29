import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  AccessibilityRole,
  Animated,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/constants';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface TagChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

/**
 * Tag Chip Component for multi-select tags
 * Implements chip-based multi-select with animations
 */
const TagChip: React.FC<TagChipProps> = ({
  label,
  isSelected,
  onPress,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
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
        styles.chip,
        isSelected && styles.chipSelected,
        disabled && styles.chipDisabled,
      ]}
      accessible={true}
      accessibilityRole={'checkbox' as AccessibilityRole}
      accessibilityLabel={`${label} tag`}
      aria-checked={isSelected}
      accessibilityState={{ checked: isSelected, disabled }}
    >
      <Text
        style={[
          styles.chipText,
          isSelected && styles.chipTextSelected,
          disabled && styles.chipTextDisabled,
        ]}
      >
        {label}
      </Text>
    </AnimatedTouchable>
  );
};

interface TagSelectorProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  availableTags: string[];
  maxTags?: number;
  disabled?: boolean;
  error?: string;
}

/**
 * Tag Selector Component
 * Multi-select chip-based tag selection with max limit
 * Supports custom tag creation
 */
const TagSelector: React.FC<TagSelectorProps> = ({
  selectedTags,
  onTagsChange,
  availableTags,
  maxTags = 3,
  disabled = false,
  error,
}) => {
  const handleTagPress = (tag: string) => {
    if (disabled) return;

    const isSelected = selectedTags.includes(tag);

    if (isSelected) {
      // Deselect tag
      onTagsChange(selectedTags.filter((t) => t !== tag));
    } else {
      // Check if max tags reached
      if (selectedTags.length >= maxTags) {
        // Don't add more tags
        return;
      }
      // Select tag
      onTagsChange([...selectedTags, tag]);
    }
  };

  const isTagDisabled = (tag: string): boolean => {
    if (disabled) return true;
    // Disable unselected tags if max reached
    if (selectedTags.length >= maxTags && !selectedTags.includes(tag)) {
      return true;
    }
    return false;
  };

  return (
    <View style={styles.container}>
      <View style={styles.chipsContainer}>
        {availableTags.map((tag) => (
          <TagChip
            key={tag}
            label={tag}
            isSelected={selectedTags.includes(tag)}
            onPress={() => handleTagPress(tag)}
            disabled={isTagDisabled(tag)}
          />
        ))}
      </View>
      
      {/* Tag count indicator */}
      <Text style={styles.tagCount}>
        {selectedTags.length} / {maxTags} tags selected
      </Text>

      {/* Error message */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1.5,
    borderColor: COLORS.border.light,
    minHeight: 44, // Accessibility touch target
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipDisabled: {
    opacity: 0.5,
  },
  chipText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.text.primary,
  },
  chipTextSelected: {
    color: COLORS.text.white,
  },
  chipTextDisabled: {
    color: COLORS.text.disabled,
  },
  tagCount: {
    marginTop: SPACING.sm,
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.text.secondary,
    textAlign: 'right',
  },
  errorText: {
    marginTop: SPACING.xs,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.error,
  },
});

export default TagSelector;
