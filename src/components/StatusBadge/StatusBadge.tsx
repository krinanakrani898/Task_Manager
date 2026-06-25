import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { TaskPriority, TaskStatus } from '../../types';

interface StatusBadgeProps {
  type: 'priority' | 'status';
  value: TaskPriority | TaskStatus;
  style?: ViewStyle;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, value, style }) => {
  const getBadgeStyles = () => {
    let containerStyle: ViewStyle = {};
    let textStyle: TextStyle = {};
    let label = '';

    if (type === 'priority') {
      const val = value as TaskPriority;
      label = val.charAt(0).toUpperCase() + val.slice(1);
      
      switch (val) {
        case 'high':
          containerStyle = {
            backgroundColor: COLORS.priority.high.bg,
            borderColor: COLORS.priority.high.border,
          };
          textStyle = { color: COLORS.priority.high.text };
          break;
        case 'medium':
          containerStyle = {
            backgroundColor: COLORS.priority.medium.bg,
            borderColor: COLORS.priority.medium.border,
          };
          textStyle = { color: COLORS.priority.medium.text };
          break;
        case 'low':
          containerStyle = {
            backgroundColor: COLORS.priority.low.bg,
            borderColor: COLORS.priority.low.border,
          };
          textStyle = { color: COLORS.priority.low.text };
          break;
      }
    } else {
      const val = value as TaskStatus;
      label = val === 'completed' ? 'Done' : 'Pending';

      if (val === 'completed') {
        containerStyle = {
          backgroundColor: COLORS.status.completedBg,
          borderColor: COLORS.status.completedBorder,
        };
        textStyle = { color: COLORS.status.completed };
      } else {
        containerStyle = {
          backgroundColor: COLORS.status.pendingBg,
          borderColor: COLORS.status.pendingBorder,
        };
        textStyle = { color: COLORS.status.pending };
      }
    }

    return { containerStyle, textStyle, label };
  };

  const { containerStyle, textStyle, label } = getBadgeStyles();

  return (
    <View style={[styles.badge, containerStyle, style]}>
      <Text style={[styles.text, textStyle]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
