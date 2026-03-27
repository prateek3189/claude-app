import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AnalysisResult as AnalysisResultType } from '../services/openai';
import { DifficultyBadge } from './DifficultyBadge';

interface Props {
  result: AnalysisResultType;
  onDismiss: () => void;
  onSave?: () => void;
  isSaved?: boolean;
}

export function AnalysisResult({ result, onDismiss, onSave, isSaved }: Props) {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.aiIcon}>
            <Text style={styles.aiIconText}>✨</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Solution</Text>
            <Text style={styles.headerSub}>Powered by GPT-4o</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onDismiss} style={styles.dismissBtn}>
          <Ionicons name="close" size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Problem */}
      <View style={styles.problemBox}>
        <Text style={styles.problemLabel}>📋 Problem Identified</Text>
        <Text style={styles.problemText}>{result.problem}</Text>
        <View style={styles.metaRow}>
          <DifficultyBadge difficulty={result.difficulty} />
          <View style={styles.conceptsRow}>
            {result.concepts.slice(0, 2).map((c) => (
              <View key={c} style={styles.conceptChip}>
                <Text style={styles.conceptText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Answer */}
      <View style={styles.answerBox}>
        <View style={styles.answerIconRow}>
          <View style={styles.answerIcon}>
            <Ionicons name="checkmark-circle" size={22} color={Colors.success} />
          </View>
          <Text style={styles.answerLabel}>Answer</Text>
        </View>
        <Text style={styles.answerText}>{result.answer}</Text>
      </View>

      {/* Steps */}
      <Text style={styles.stepsTitle}>Step-by-Step Breakdown</Text>
      {result.steps.map((s, idx) => {
        const isOpen = expandedStep === idx;
        return (
          <TouchableOpacity
            key={s.step}
            style={[styles.stepCard, isOpen && styles.stepCardOpen]}
            onPress={() => setExpandedStep(isOpen ? null : idx)}
            activeOpacity={0.8}
          >
            <View style={styles.stepHeader}>
              <View style={styles.stepNumBg}>
                <Text style={styles.stepNum}>{s.step}</Text>
              </View>
              <Text style={styles.stepTitle} numberOfLines={isOpen ? undefined : 1}>
                {s.title}
              </Text>
              <Ionicons
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={16}
                color={Colors.textMuted}
              />
            </View>
            {isOpen && (
              <Text style={styles.stepExplanation}>{s.explanation}</Text>
            )}
          </TouchableOpacity>
        );
      })}

      {/* Concepts */}
      {result.concepts.length > 0 && (
        <View style={styles.conceptsSection}>
          <Text style={styles.conceptsSectionTitle}>📚 Key Concepts</Text>
          <View style={styles.conceptsWrap}>
            {result.concepts.map((c) => (
              <View key={c} style={styles.conceptChipLarge}>
                <Text style={styles.conceptChipLargeText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Save Button */}
      {onSave && (
        <TouchableOpacity
          style={[styles.saveBtn, isSaved && styles.saveBtnSaved]}
          onPress={onSave}
          disabled={isSaved}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={isSaved ? '#FFFFFF' : '#FFFFFF'}
          />
          <Text style={styles.saveBtnText}>
            {isSaved ? 'Saved to Library' : 'Save to Library'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: Colors.primaryLight,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  aiIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiIconText: { fontSize: 18 },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  dismissBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  problemBox: {
    margin: 14,
    marginBottom: 10,
    backgroundColor: Colors.background,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  problemLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  problemText: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  conceptsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  conceptChip: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  conceptText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
  },
  answerBox: {
    marginHorizontal: 14,
    marginBottom: 14,
    backgroundColor: Colors.successLight,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.success + '40',
  },
  answerIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  answerIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.success,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  answerText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  stepsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  stepCard: {
    marginHorizontal: 14,
    marginBottom: 8,
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  stepCardOpen: {
    borderColor: Colors.primary + '60',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  stepNumBg: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  stepNum: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  stepTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  stepExplanation: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 2,
  },
  conceptsSection: {
    margin: 14,
    marginTop: 4,
  },
  conceptsSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  conceptsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  conceptChipLarge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  conceptChipLargeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    marginHorizontal: 14,
    marginTop: 4,
    marginBottom: 14,
    borderRadius: 14,
    paddingVertical: 14,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnSaved: {
    backgroundColor: Colors.success,
    shadowColor: Colors.success,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
