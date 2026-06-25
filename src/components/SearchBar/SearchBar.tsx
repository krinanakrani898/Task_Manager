import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';
import { TaskFilter, TaskSortBy } from '../../types';

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  activeSort: TaskSortBy;
  onSortChange: (sort: TaskSortBy) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  onQueryChange,
  activeFilter,
  onFilterChange,
  activeSort,
  onSortChange,
}) => {
  const filters: { label: string; value: TaskFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Done', value: 'completed' },
  ];

  const sortOptions: { label: string; value: TaskSortBy }[] = [
    { label: 'Newest', value: 'createdAt-desc' },
    { label: 'Oldest', value: 'createdAt-asc' },
    { label: 'Priority High', value: 'priority-desc' },
    { label: 'Priority Low', value: 'priority-asc' },
  ];

  return (
    <View style={styles.container}>
      {/* Search Input field */}
      <View style={styles.searchRow}>
        <View style={styles.searchWrapper}>
          {/* Custom CSS Magnifying Glass Icon */}
          <View style={styles.searchIconContainer}>
            <View style={styles.glassCircle} />
            <View style={styles.glassHandle} />
          </View>
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={onQueryChange}
            placeholder="Search tasks..."
            placeholderTextColor={COLORS.textMuted}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => onQueryChange('')} style={styles.clearButton}>
              <View style={styles.clearCrossLine1} />
              <View style={styles.clearCrossLine2} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter pills scrollable row */}
      <View style={styles.filtersWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          {filters.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <TouchableOpacity
                key={f.value}
                style={[
                  styles.filterPill,
                  isActive && styles.filterPillActive,
                ]}
                onPress={() => onFilterChange(f.value)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.filterTextActive,
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Sorting pills scrollable row */}
      <View style={styles.sortWrapper}>
        <Text style={[TYPOGRAPHY.label, styles.sortLabel]}>Sort By</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sortScrollContent}
        >
          {sortOptions.map((s) => {
            const isActive = activeSort === s.value;
            return (
              <TouchableOpacity
                key={s.value}
                style={[
                  styles.sortPill,
                  isActive && styles.sortPillActive,
                ]}
                onPress={() => onSortChange(s.value)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.sortText,
                    isActive && styles.sortTextActive,
                  ]}
                >
                  {s.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  searchRow: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  input: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: 0,
    marginLeft: SPACING.sm,
  },
  searchIconContainer: {
    width: 16,
    height: 16,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassCircle: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  glassHandle: {
    width: 5,
    height: 2,
    backgroundColor: COLORS.textSecondary,
    position: 'absolute',
    bottom: 2,
    right: 0,
    transform: [{ rotate: '45deg' }],
  },
  clearButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearCrossLine1: {
    width: 10,
    height: 1.5,
    backgroundColor: COLORS.textSecondary,
    transform: [{ rotate: '45deg' }],
    position: 'absolute',
  },
  clearCrossLine2: {
    width: 10,
    height: 1.5,
    backgroundColor: COLORS.textSecondary,
    transform: [{ rotate: '-45deg' }],
    position: 'absolute',
  },
  filtersWrapper: {
    marginTop: SPACING.md,
  },
  filterScrollContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  filterPill: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    ...TYPOGRAPHY.bodySm,
    fontFamily: 'Montserrat-SemiBold',
    color: COLORS.textSecondary,
  },
  filterTextActive: {
    color: COLORS.white,
  },
  sortWrapper: {
    marginTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  sortLabel: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 10,
    color: COLORS.textMuted,
    marginRight: SPACING.sm,
  },
  sortScrollContent: {
    gap: 6,
  },
  sortPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortPillActive: {
    borderColor: COLORS.primaryLight,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  sortText: {
    fontSize: 11,
    fontFamily: 'Montserrat-Medium',
    color: COLORS.textMuted,
  },
  sortTextActive: {
    color: COLORS.primaryLight,
    fontFamily: 'Montserrat-Bold',
  },
});
