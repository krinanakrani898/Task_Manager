import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../constants/theme';
import { DashboardScreenProps } from '../../navigation/types';
import { useTasks } from '../../hooks/useTasks';
import { useTaskStore } from '../../store/taskStore';
import { StatsSection } from '../../components/StatsSection/StatsSection';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { TaskCard } from '../../components/TaskCard/TaskCard';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';
import { DeleteConfirmModal } from '../../components/DeleteConfirmModal/DeleteConfirmModal';

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  // Hydration check — true once AsyncStorage data has been loaded
  const isHydrated = useTaskStore((state) => state._hasHydrated);

  const {
    tasks,
    allTasksRaw,
    stats,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    toggleTaskStatus,
    deleteTask,
  } = useTasks();

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState<{ visible: boolean; id: string; title: string }>({
    visible: false,
    id: '',
    title: '',
  });

  const handleAddTaskPress = () => {
    navigation.navigate('AddTask');
  };

  const handleTaskPress = (taskId: string) => {
    navigation.navigate('TaskDetail', { taskId });
  };

  const handleDeleteRequest = (taskId: string, title: string) => {
    setDeleteModal({ visible: true, id: taskId, title });
  };

  const handleDeleteConfirm = () => {
    deleteTask(deleteModal.id);
    setDeleteModal({ visible: false, id: '', title: '' });
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ visible: false, id: '', title: '' });
  };

  // Extract dynamic safe area style calculation from JSX
  const bottomContainerStyle = [
    styles.bottomContainer,
    { paddingBottom: Math.max(insets.bottom, SPACING.lg) },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={TYPOGRAPHY.h1}>My Tasks</Text>
          <Text style={TYPOGRAPHY.bodySm}>Manage your daily milestones</Text>
        </View>
      </View>

      {/* Stats Section */}
      <StatsSection stats={stats} />

      {/* Search & Filter section */}
      <SearchBar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        activeFilter={filter}
        onFilterChange={setFilter}
        activeSort={sortBy}
        onSortChange={setSortBy}
      />

      {/* Task List — show spinner while hydrating, list/empty after */}
      {!isHydrated ? (
        <LoadingSpinner message="Loading your tasks..." />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            allTasksRaw.length === 0 ? (
              <EmptyState
                title="No tasks yet"
                description="Keep track of your projects by adding tasks. Select priority and get started."
              />
            ) : (
              <EmptyState
                title="No matches found"
                description="No tasks fit the active search criteria or filters. Clear search or change filters."
                actionTitle="Reset Search"
                onActionPress={() => {
                  setSearchQuery('');
                  setFilter('all');
                }}
              />
            )
          }
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() => handleTaskPress(item.id)}
              onSwipeDelete={() => handleDeleteRequest(item.id, item.title)}
              onSwipeToggleStatus={() => toggleTaskStatus(item.id)}
            />
          )}
        />
      )}

      {/* Sticky Bottom Add Task Button Container */}
      <View style={bottomContainerStyle}>
        <Text style={styles.statsLabelBottom}>
          Total Tasks: {stats.total}   Pending: {stats.pending}
        </Text>
        <TouchableOpacity
          style={styles.addTaskButton}
          onPress={handleAddTaskPress}
          activeOpacity={0.8}
        >
          <Text style={styles.addTaskButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      {/* Custom Delete Confirmation Modal */}
      <DeleteConfirmModal
        visible={deleteModal.visible}
        taskTitle={deleteModal.title}
        onCancel={handleDeleteCancel}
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
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  listContent: {
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  bottomContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.lg,
  },
  addTaskButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  addTaskButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
    fontFamily: 'Montserrat-Bold',
  },
  statsLabelBottom: {
    ...TYPOGRAPHY.body,
    fontFamily: 'Montserrat-SemiBold',
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
});
