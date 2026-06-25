import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';
import { Button } from '../common/Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionTitle?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionTitle,
  onActionPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.graphicContainer}>
        {/* Modern decorative checklist visual using Views */}
        <View style={styles.circleBg}>
          <View style={styles.cardGraphic1} />
          <View style={styles.cardGraphic2}>
            <View style={styles.checkbox} />
            <View style={styles.lineLong} />
            <View style={styles.lineShort} />
          </View>
        </View>
      </View>
      
      <Text style={[TYPOGRAPHY.h2, styles.title]}>{title}</Text>
      <Text style={[TYPOGRAPHY.body, styles.description]}>{description}</Text>
      
      {actionTitle && onActionPress && (
        <Button
          title={actionTitle}
          onPress={onActionPress}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxl,
    marginVertical: SPACING.xxl,
  },
  graphicContainer: {
    marginBottom: SPACING.xl,
  },
  circleBg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cardGraphic1: {
    width: 50,
    height: 60,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    position: 'absolute',
    top: 15,
    left: 20,
    transform: [{ rotate: '-10deg' }],
  },
  cardGraphic2: {
    width: 50,
    height: 60,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'absolute',
    top: 22,
    left: 32,
    transform: [{ rotate: '5deg' }],
    padding: SPACING.sm,
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkbox: {
    width: 10,
    height: 10,
    borderRadius: 2,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: 'transparent',
  },
  lineLong: {
    width: '100%',
    height: 2,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 1,
  },
  lineShort: {
    width: '60%',
    height: 2,
    backgroundColor: COLORS.textMuted,
    borderRadius: 1,
  },
  title: {
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  description: {
    textAlign: 'center',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  button: {
    minWidth: 160,
  },
});
