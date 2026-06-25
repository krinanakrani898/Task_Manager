import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';
import { TaskPriority } from '../../types';

interface DropdownProps {
  label: string;
  value: TaskPriority;
  onValueChange: (value: TaskPriority) => void;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  value,
  onValueChange,
  error,
  containerStyle,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const options: { label: string; value: TaskPriority }[] = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
  ];

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  const handleSelect = (val: TaskPriority) => {
    onValueChange(val);
    setIsOpen(false);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      
      {/* Dropdown Header */}
      <TouchableOpacity
        style={styles.dropdownHeader}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
      >
        <Text style={styles.selectedText}>{selectedOption.label}</Text>
        <View style={styles.arrowContainer}>
          <View style={isOpen ? styles.arrowUp : styles.arrowDown} />
        </View>
      </TouchableOpacity>

      {/* Dropdown Options List */}
      {isOpen && (
        <View style={styles.optionsContainer}>
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isLast = index === options.length - 1;
            return (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionItem,
                  isSelected && styles.optionItemActive,
                  isLast && styles.optionItemLast,
                ]}
                onPress={() => handleSelect(option.value)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.optionText,
                    isSelected && styles.optionTextActive,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
    zIndex: 1000,
  },
  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  dropdownHeader: {
    height: 48,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
  },
  selectedText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
    height: 24,
  },
  arrowDown: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.textSecondary,
  },
  arrowUp: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.textSecondary,
  },
  optionsContainer: {
    marginTop: 4,
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  optionItem: {
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionItemLast: {
    borderBottomWidth: 0,
  },
  optionItemActive: {
    backgroundColor: COLORS.primary,
  },
  optionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  optionTextActive: {
    color: COLORS.white,
    fontFamily: 'Montserrat-Bold',
  },
  errorText: {
    ...TYPOGRAPHY.bodySm,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
});
