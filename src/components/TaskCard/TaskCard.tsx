import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, PanResponder } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../constants/theme';
import { Task } from '../../types';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { formatDate } from '../../utils/date';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onSwipeDelete: () => void;
  onSwipeToggleStatus: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onPress,
  onSwipeDelete,
  onSwipeToggleStatus,
}) => {
  const pan = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Intercept horizontal gestures when horizontal swipe distance is larger than vertical
        return Math.abs(gestureState.dx) > 10 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5;
      },
      onPanResponderGrant: () => {
        pan.setValue(0);
      },
      onPanResponderMove: (_, gestureState) => {
        let newX = gestureState.dx;
        // Damping resistance past target thresholds
        if (newX > 100) {
          newX = 100 + (newX - 100) * 0.25;
        } else if (newX < -100) {
          newX = -100 + (newX + 100) * 0.25;
        }
        pan.setValue(newX);
      },
      onPanResponderRelease: (_, gestureState) => {
        const threshold = 70;
        if (gestureState.dx > threshold) {
          // Swipe Right -> Toggle Status
          Animated.timing(pan, {
            toValue: 200,
            duration: 150,
            useNativeDriver: true,
          }).start(() => {
            onSwipeToggleStatus();
            Animated.spring(pan, {
              toValue: 0,
              useNativeDriver: true,
              bounciness: 4,
            }).start();
          });
        } else if (gestureState.dx < -threshold) {
          // Swipe Left -> Delete
          Animated.timing(pan, {
            toValue: -200,
            duration: 150,
            useNativeDriver: true,
          }).start(() => {
            onSwipeDelete();
            Animated.spring(pan, {
              toValue: 0,
              useNativeDriver: true,
              bounciness: 4,
            }).start();
          });
        } else {
          // Snap back
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 4,
          }).start();
        }
      },
    })
  ).current;

  const isDone = task.status === 'completed';

  // Responsive scale animations for the background icons
  const scaleLeft = pan.interpolate({
    inputRange: [0, 70],
    outputRange: [0.6, 1.15],
    extrapolate: 'clamp',
  });

  const scaleRight = pan.interpolate({
    inputRange: [-70, 0],
    outputRange: [1.15, 0.6],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.cardContainer}>
      {/* Background Action Underlay */}
      <View style={StyleSheet.absoluteFill}>
        {/* Swipe Right -> Complete / Undo */}
        <Animated.View
          style={[
            styles.actionBackground,
            isDone ? styles.pendingAction : styles.completeAction,
            {
              opacity: pan.interpolate({
                inputRange: [0, 40],
                outputRange: [0, 1],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <Animated.View style={[styles.actionContent, { transform: [{ scale: scaleLeft }] }]}>
            {isDone ? (
              <View style={styles.undoIcon}>
                <View style={styles.undoArrow} />
              </View>
            ) : (
              <View style={styles.checkIcon} />
            )}
            <Text style={styles.actionText}>{isDone ? 'Undo' : 'Done'}</Text>
          </Animated.View>
        </Animated.View>

        {/* Swipe Left -> Delete */}
        <Animated.View
          style={[
            styles.actionBackground,
            styles.rightAction,
            {
              opacity: pan.interpolate({
                inputRange: [-40, 0],
                outputRange: [1, 0],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <Animated.View style={[styles.actionContent, { transform: [{ scale: scaleRight }] }]}>
            <View style={styles.trashIconContainer}>
              <View style={styles.trashLid} />
              <View style={styles.trashBody} />
            </View>
            <Text style={styles.actionText}>Delete</Text>
          </Animated.View>
        </Animated.View>
      </View>

      {/* Foreground Task Card */}
      <Animated.View
        style={{
          transform: [{ translateX: pan }],
        }}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          style={[styles.card, isDone && styles.cardCompleted]}
          onPress={onPress}
          activeOpacity={0.95}
        >
          <View style={styles.cardHeader}>
            <Text
              style={[
                TYPOGRAPHY.h3,
                styles.title,
                isDone && styles.titleCompleted,
              ]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            <StatusBadge type="priority" value={task.priority} />
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.date}>{formatDate(task.createdAt)}</Text>
            <StatusBadge type="status" value={task.status} />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.xs,
    position: 'relative',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  cardCompleted: {
    backgroundColor: COLORS.completedCard,
    borderColor: COLORS.status.completedBorder,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.status.completed,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  textCompleted: {
    color: COLORS.textSecondary,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    ...TYPOGRAPHY.bodySm,
    color: COLORS.textMuted,
  },

  // Swipe Action Styles
  actionBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  completeAction: {
    backgroundColor: COLORS.status.completed,
    alignItems: 'flex-start',
  },
  pendingAction: {
    backgroundColor: COLORS.status.pending,
    alignItems: 'flex-start',
  },
  rightAction: {
    backgroundColor: COLORS.danger,
    alignItems: 'flex-end',
  },
  actionContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionText: {
    ...TYPOGRAPHY.bodySm,
    color: COLORS.white,
    fontFamily: 'Montserrat-Bold',
    textTransform: 'uppercase',
  },

  // Custom CSS Icons (so no SVG libraries are required)
  checkIcon: {
    width: 16,
    height: 8,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: COLORS.white,
    transform: [{ rotate: '-45deg' }],
    marginBottom: 4,
  },
  undoIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopColor: 'transparent',
    transform: [{ rotate: '45deg' }],
    position: 'relative',
  },
  undoArrow: {
    position: 'absolute',
    top: -2,
    left: -2,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderBottomWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.white,
    transform: [{ rotate: '-45deg' }],
  },
  trashIconContainer: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trashLid: {
    width: 16,
    height: 3,
    backgroundColor: COLORS.white,
    borderRadius: 1,
    marginBottom: 1,
  },
  trashBody: {
    width: 12,
    height: 12,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopWidth: 0,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
});
