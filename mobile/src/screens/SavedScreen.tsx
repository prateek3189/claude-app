import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Modal,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { AnalysisResult } from '../components/AnalysisResult';
import { useSaved, SavedScan } from '../context/SavedContext';

const filters = ['All', 'Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry', 'Math'];

const topicColors: Record<string, string> = {
  Algebra: Colors.primary,
  Geometry: Colors.accent,
  Calculus: Colors.secondary,
  Statistics: Colors.warning,
  Trigonometry: '#9B59B6',
  Math: Colors.primary,
};

export function SavedScreen() {
  const { savedScans, removeScan } = useSaved();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScan, setSelectedScan] = useState<SavedScan | null>(null);

  const activeTopics = ['All', ...Array.from(new Set(savedScans.map((s) => s.topic)))];
  const visibleFilters = filters.filter((f) => activeTopics.includes(f));

  const filtered = savedScans.filter((s) => {
    const matchesTopic = activeFilter === 'All' || s.topic === activeFilter;
    const matchesSearch =
      searchQuery === '' ||
      s.result.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Saved Problems</Text>
        <Text style={styles.countLabel}>{savedScans.length} saved</Text>
      </View>

      {savedScans.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconBg}>
            <Ionicons name="bookmark-outline" size={40} color={Colors.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No saved problems yet</Text>
          <Text style={styles.emptySub}>
            Scan a homework problem and tap{'\n'}"Save to Library" to keep it here.
          </Text>
        </View>
      ) : (
        <>
          {/* Search */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={18} color={Colors.textMuted} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search problems..."
              placeholderTextColor={Colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>

          {/* Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {visibleFilters.map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                onPress={() => setActiveFilter(f)}
              >
                <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
                  {f}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Problems List */}
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {filtered.length === 0 ? (
              <View style={styles.noResultsState}>
                <Text style={styles.noResultsIcon}>🔍</Text>
                <Text style={styles.noResultsTitle}>No problems found</Text>
                <Text style={styles.noResultsSub}>Try adjusting your search or filters</Text>
              </View>
            ) : (
              filtered.map((scan) => (
                <TouchableOpacity
                  key={scan.id}
                  style={styles.card}
                  activeOpacity={0.8}
                  onPress={() => setSelectedScan(scan)}
                >
                  <View style={styles.cardTop}>
                    <View style={styles.topicRow}>
                      <View
                        style={[
                          styles.topicBadge,
                          { backgroundColor: (topicColors[scan.topic] ?? Colors.primary) + '20' },
                        ]}
                      >
                        <Text
                          style={[
                            styles.topicText,
                            { color: topicColors[scan.topic] ?? Colors.primary },
                          ]}
                        >
                          {scan.topic}
                        </Text>
                      </View>
                      <DifficultyBadge difficulty={scan.result.difficulty} />
                    </View>
                    <TouchableOpacity onPress={() => removeScan(scan.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      <Ionicons name="bookmark" size={20} color={Colors.primary} />
                    </TouchableOpacity>
                  </View>

                  {scan.imageUri ? (
                    <Image source={{ uri: scan.imageUri }} style={styles.thumbnail} resizeMode="cover" />
                  ) : null}

                  <Text style={styles.question} numberOfLines={3}>
                    {scan.result.problem}
                  </Text>

                  <View style={styles.cardBottom}>
                    <Text style={styles.savedAt}>{scan.savedAt}</Text>
                    <View style={styles.viewBtn}>
                      <Text style={styles.viewBtnText}>View Solution</Text>
                      <Ionicons name="chevron-forward" size={14} color={Colors.primary} />
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            )}
            <View style={styles.bottomPad} />
          </ScrollView>
        </>
      )}

      {/* Solution Modal */}
      <Modal
        visible={selectedScan !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedScan(null)}
      >
        <SafeAreaView style={styles.modalSafeArea} edges={['top']}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Solution</Text>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setSelectedScan(null)}>
              <Ionicons name="close" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            {selectedScan?.imageUri ? (
              <Image
                source={{ uri: selectedScan.imageUri }}
                style={styles.modalImage}
                resizeMode="cover"
              />
            ) : null}
            {selectedScan && (
              <AnalysisResult
                result={selectedScan.result}
                onDismiss={() => setSelectedScan(null)}
              />
            )}
            <View style={styles.bottomPad} />
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  countLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
    paddingHorizontal: 32,
  },
  emptyIconBg: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },
  noResultsState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  noResultsIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  noResultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  noResultsSub: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 20,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  filterRow: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  topicRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  topicBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  topicText: {
    fontSize: 12,
    fontWeight: '700',
  },
  thumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
  },
  question: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
    lineHeight: 22,
    marginBottom: 12,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  savedAt: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  bottomPad: {
    height: 24,
  },
  modalSafeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImage: {
    width: '100%',
    height: 200,
  },
});
