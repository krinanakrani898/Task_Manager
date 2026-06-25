import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';
import { AddTaskScreenProps } from '../../navigation/types';
import { useTaskStore } from '../../store/taskStore';
import { Input } from '../../components/common/Input';
import { Dropdown } from '../../components/common/Dropdown';
import { Button } from '../../components/common/Button';

const taskSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(1, 'Title is required')
    .max(50, 'Title is too long (max 50 chars)')
    .trim(),
  description: z
    .string()
    .max(300, 'Description is too long (max 300 chars)')
    .optional(),
  priority: z.enum(['low', 'medium', 'high'] as const),
});

type TaskFormValues = z.infer<typeof taskSchema>;

export const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation, route }) => {
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);

  const existingTask = isEditing ? tasks.find((t) => t.id === taskId) : undefined;

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
    },
  });

  // Prepopulate form if editing
  useEffect(() => {
    if (isEditing && existingTask) {
      setValue('title', existingTask.title);
      setValue('description', existingTask.description || '');
      setValue('priority', existingTask.priority);
    }
  }, [isEditing, existingTask, setValue]);

  const onSubmit = (data: TaskFormValues) => {
    Keyboard.dismiss();
    
    if (isEditing && taskId) {
      updateTask(taskId, {
        title: data.title,
        description: data.description || undefined,
        priority: data.priority,
      });
    } else {
      addTask(data.title, data.description || undefined, data.priority);
    }

    navigation.goBack();
  };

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
        <Text style={TYPOGRAPHY.h2}>{isEditing ? 'Edit Task' : 'New Task'}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={[TYPOGRAPHY.body, styles.subtitle]}>
            {isEditing
              ? 'Modify details of your project task'
              : 'Add a new item to your task list and set priority'}
          </Text>

          {/* Title Input */}
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Task Title *"
                placeholder="e.g. Design app mockups"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.title?.message}
                maxLength={50}
                autoFocus={!isEditing}
              />
            )}
          />

          {/* Description Input */}
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Description (Optional)"
                placeholder="Describe what needs to be done..."
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.description?.message}
                multiline
                numberOfLines={4}
                maxLength={300}
              />
            )}
          />

          {/* Priority selection */}
          <Controller
            control={control}
            name="priority"
            render={({ field: { onChange, value } }) => (
              <Dropdown
                label="Task Priority"
                value={value}
                onValueChange={onChange}
                error={errors.priority?.message}
              />
            )}
          />

          {/* Action button */}
          <Button
            title={isEditing ? 'Save Changes' : 'Save Task'}
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            style={styles.submitBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  subtitle: {
    marginBottom: SPACING.xl,
    color: COLORS.textSecondary,
  },
  submitBtn: {
    marginTop: SPACING.md,
  },
});
