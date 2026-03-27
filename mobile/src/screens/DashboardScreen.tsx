import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { SectionHeader } from '../components/SectionHeader';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { PhotoWidget } from '../components/PhotoWidget';
import { useSaved } from '../context/SavedContext';

export function DashboardScreen() {
  const { savedScans } = useSaved();
  const recentScans = savedScans.slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning! 👋</Text>
            <Text style={styles.subtitle}>What homework can I help you solve?</Text>
          </View>
          <View style={styles.iconBg}>
            <Ionicons name="school-outline" size={26} color={Colors.primary} />
          </View>
        </View>

        {/* Photo Widget */}
        <PhotoWidget />

        {/* Recent Scans */}
        {recentScans.length > 0 && (
          <>
            <SectionHeader title="Recent Scans" />
            {recentScans.map((scan) => (
              <View key={scan.id} style={styles.scanCard}>
                <View style={styles.scanTop}>
                  <View style={styles.scanTopicRow}>
                    <View style={[styles.topicDot, { backgroundColor: Colors.primary }]} />
                    <Text style={styles.scanTopic}>{scan.topic}</Text>
                  </View>
                  <DifficultyBadge difficulty={scan.result.difficulty} />
                </View>
                {scan.imageUri ? (
                  <Image
                    source={{ uri: scan.imageUri }}
                    style={styles.scanThumbnail}
                    resizeMode="cover"
                  />
                ) : null}
                <Text style={styles.scanQuestion} numberOfLines={2}>
                  {scan.result.problem}
                </Text>
                <View style={styles.scanBottom}>
                  <Text style={styles.scanTime}>{scan.savedAt}</Text>
                  <View style={styles.solvedBadge}>
                    <Text style={styles.solvedText}>✓ Solved</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  scanTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  scanTopicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  topicDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  scanTopic: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  scanThumbnail: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  scanQuestion: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 10,
  },
  scanBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scanTime: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  solvedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.successLight,
  },
  solvedText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.success,
  },
  bottomPad: {
    height: 24,
  },
});
