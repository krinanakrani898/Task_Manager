import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../constants/theme';
import { TaskDetailScreenProps } from '../../navigation/types';
import { useTaskStore } from '../../store/taskStore';
import { Button } from '../../components/common/Button';
import { DeleteConfirmModal } from '../../components/DeleteConfirmModal/DeleteConfirmModal';
import { formatDate } from '../../utils/date';

export const TaskDetailScreen: React.FC<TaskDetailScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const taskId = route.params.taskId;

  const tasks = useTaskStore((state) => state.tasks);
  const toggleTaskStatus = useTaskStore((state) => state.toggleTaskStatus);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const task = tasks.find((t) => t.id === taskId);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // If task was deleted, go back
  if (!task) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={[TYPOGRAPHY.h2, styles.errorText]}>Task Not Found</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  const handleDeleteConfirm = () => {
    setDeleteModalVisible(false);
    deleteTask(task.id);
    navigation.goBack();
  };

  const handleEdit = () => {
    navigation.navigate('AddTask', { taskId: task.id });
  };

  const isCompleted = task.status === 'completed';

  const actionPanelStyle = [
    styles.actionPanel,
    { paddingBottom: Math.max(insets.bottom, SPACING.lg) },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header bar */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <View style={styles.backArrowLine1} />
          <View style={styles.backArrowLine2} />
        </TouchableOpacity>
        <Text style={TYPOGRAPHY.h2}>Task Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Info card matching Screen 3 Mock UI */}
        <View style={styles.detailCard}>
          <Text style={[TYPOGRAPHY.h1, styles.title, isCompleted && styles.titleCompleted]}>
            {task.title}
          </Text>

          <View style={styles.metaContainer}>
            <Text style={styles.metaText}>
              Priority: <Text style={styles.metaTextValue}>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</Text>
            </Text>

            <Text style={styles.metaText}>
              Status: <Text style={styles.metaTextValue}>{isCompleted ? 'Done' : 'Pending'}</Text>
            </Text>

            <Text style={styles.metaText}>
              Created: <Text style={styles.metaTextValue}>{formatDate(task.createdAt)}</Text>
            </Text>
          </View>

          {task.description ? (
            <>
              <View style={styles.divider} />
              <Text style={styles.metaLabel}>Description</Text>
              <Text style={[TYPOGRAPHY.body, styles.descriptionText]}>
                {task.description}
              </Text>
            </>
          ) : null}
        </View>
      </ScrollView>

      {/* Action panel at the bottom */}
      <View style={actionPanelStyle}>
        <Button
          title={isCompleted ? 'Mark Pending' : 'Mark Completed'}
          onPress={() => toggleTaskStatus(task.id)}
          variant={isCompleted ? 'secondary' : 'primary'}
          style={styles.actionBtn}
        />
        <View style={styles.secondaryActions}>
          <Button
            title="Edit"
            onPress={handleEdit}
            variant="outline"
            style={[styles.actionBtn, styles.flexBtn]}
          />
          <Button
            title="Delete"
            onPress={() => setDeleteModalVisible(true)}
            variant="danger"
            style={[styles.actionBtn, styles.flexBtn]}
          />
        </View>
      </View>

      {/* Custom Delete Confirmation Modal */}
      <DeleteConfirmModal
        visible={deleteModalVisible}
        taskTitle={task.title}
        onCancel={() => setDeleteModalVisible(false)}
        onConfirm={handleDeleteConfirm}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    marginBottom: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backArrowLine1: {
    width: 10,
    height: 2,
    backgroundColor: COLORS.textPrimary,
    transform: [{ rotate: '-45deg' }],
    position: 'absolute',
    top: 11,
    left: 10,
  },
  backArrowLine2: {
    width: 10,
    height: 2,
    backgroundColor: COLORS.textPrimary,
    transform: [{ rotate: '45deg' }],
    position: 'absolute',
    bottom: 11,
    left: 10,
  },
  headerSpacer: {
    width: 32,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  detailCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.md,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    marginBottom: SPACING.lg,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  metaContainer: {
    marginBottom: SPACING.sm,
    gap: 6,
  },
  metaText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  metaTextValue: {
    color: COLORS.textPrimary,
    fontFamily: 'Montserrat-SemiBold',
  },
  metaLabel: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
    fontSize: 10,
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  descriptionText: {
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  actionPanel: {
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionBtn: {
    height: 46,
  },
  flexBtn: {
    flex: 1,
  },
});
