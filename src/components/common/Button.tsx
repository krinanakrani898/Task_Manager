import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) => {
  const getStyles = () => {
    let buttonStyle: ViewStyle = styles.primaryButton;
    let textStyle: TextStyle = styles.primaryText;

    switch (variant) {
      case 'secondary':
        buttonStyle = styles.secondaryButton;
        textStyle = styles.secondaryText;
        break;
      case 'outline':
        buttonStyle = styles.outlineButton;
        textStyle = styles.outlineText;
        break;
      case 'danger':
        buttonStyle = styles.dangerButton;
        textStyle = styles.dangerText;
        break;
    }

    if (disabled) {
      buttonStyle = { ...buttonStyle, ...styles.disabledButton };
    }

    return { buttonStyle, textStyle };
  };

  const { buttonStyle, textStyle } = getStyles();

  return (
    <TouchableOpacity
      style={[styles.baseButton, buttonStyle, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? COLORS.primary : COLORS.white}
        />
      ) : (
        <Text style={[TYPOGRAPHY.button, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  primaryText: {
    color: COLORS.white,
  },
  secondaryButton: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryText: {
    color: COLORS.textSecondary,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  outlineText: {
    color: COLORS.primary,
  },
  dangerButton: {
    backgroundColor: COLORS.danger,
  },
  dangerText: {
    color: COLORS.white,
  },
  disabledButton: {
    opacity: 0.5,
  },
});
