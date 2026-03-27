import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { analyzeMathImage, AnalysisResult as AnalysisResultType } from '../services/openai';
import { AnalysisResult } from './AnalysisResult';
import { useSaved } from '../context/SavedContext';

type State = 'empty' | 'preview' | 'analyzing' | 'result' | 'error';

export function PhotoWidget() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [state, setState] = useState<State>('empty');
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const { saveScan } = useSaved();

  const requestPermission = async (type: 'camera' | 'library') => {
    const { status } =
      type === 'camera'
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission needed',
        type === 'camera'
          ? 'Camera access is required to take photos.'
          : 'Photo library access is required to upload photos.'
      );
      return false;
    }
    return true;
  };

  const pickImage = async (source: 'camera' | 'library') => {
    const ok = await requestPermission(source);
    if (!ok) return;

    const pickerOptions = {
      mediaTypes: ['images'] as any,
      allowsEditing: true,
      aspect: [4, 3] as [number, number],
      quality: 0.85,
      base64: true,
    };

    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync(pickerOptions)
        : await ImagePicker.launchImageLibraryAsync(pickerOptions);

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
      setPhotoBase64(result.assets[0].base64 ?? null);
      setResult(null);
      setIsSaved(false);
      setState('preview');
    }
  };

  const handleAnalyze = async () => {
    if (!photoBase64) return;
    setState('analyzing');
    setErrorMsg('');
    try {
      const data = await analyzeMathImage(photoBase64);
      setResult(data);
      setState('result');
    } catch (err: any) {
      setErrorMsg(err?.message ?? 'Something went wrong. Please try again.');
      setState('error');
    }
  };

  const handleReset = () => {
    setPhoto(null);
    setPhotoBase64(null);
    setResult(null);
    setErrorMsg('');
    setIsSaved(false);
    setState('empty');
  };

  const handleSave = () => {
    if (photo && result && !isSaved) {
      saveScan(photo, result);
      setIsSaved(true);
    }
  };

  const handleDismissResult = () => {
    setState('preview');
  };

  return (
    <View style={styles.card}>
      {/* Card header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.iconBg}>
            <Ionicons name="camera" size={16} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.title}>Homework Scanner</Text>
            <Text style={styles.subtitle}>Snap or upload · AI solves it instantly</Text>
          </View>
        </View>
        {photo && (
          <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
            <Ionicons name="refresh-outline" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* ── EMPTY ── */}
      {state === 'empty' && (
        <View style={styles.emptyArea}>
          <View style={styles.emptyIcon}>
            <Ionicons name="image-outline" size={38} color={Colors.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>Add a photo of your homework</Text>
          <Text style={styles.emptySub}>GPT-4o will identify the problem and solve it step-by-step</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => pickImage('camera')}>
              <Ionicons name="camera-outline" size={18} color={Colors.primary} />
              <Text style={styles.actionBtnText}>Camera</Text>
            </TouchableOpacity>
            <View style={styles.actionDivider} />
            <TouchableOpacity style={styles.actionBtn} onPress={() => pickImage('library')}>
              <Ionicons name="images-outline" size={18} color={Colors.primary} />
              <Text style={styles.actionBtnText}>Upload</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ── PREVIEW ── */}
      {(state === 'preview' || state === 'analyzing') && photo && (
        <View>
          <View style={styles.previewContainer}>
            <Image source={{ uri: photo }} style={styles.preview} resizeMode="cover" />
            <View style={styles.previewOverlay}>
              <TouchableOpacity
                style={styles.overlayBtn}
                onPress={() => pickImage('camera')}
                disabled={state === 'analyzing'}
              >
                <Ionicons name="camera-outline" size={17} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.overlayBtn}
                onPress={() => pickImage('library')}
                disabled={state === 'analyzing'}
              >
                <Ionicons name="images-outline" size={17} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {state === 'analyzing' ? (
            <View style={styles.analyzingRow}>
              <ActivityIndicator size="small" color={Colors.primary} />
              <Text style={styles.analyzingText}>Analyzing with GPT-4o…</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.analyzeBtn} onPress={handleAnalyze} activeOpacity={0.85}>
              <Ionicons name="sparkles-outline" size={18} color="#fff" />
              <Text style={styles.analyzeBtnText}>Analyse with AI</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* ── ERROR ── */}
      {state === 'error' && photo && (
        <View>
          <Image source={{ uri: photo }} style={styles.preview} resizeMode="cover" />
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle-outline" size={18} color={Colors.secondary} />
            <Text style={styles.errorText} numberOfLines={3}>{errorMsg}</Text>
          </View>
          <TouchableOpacity style={styles.analyzeBtn} onPress={handleAnalyze} activeOpacity={0.85}>
            <Ionicons name="refresh-outline" size={18} color="#fff" />
            <Text style={styles.analyzeBtnText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ── RESULT ── */}
      {state === 'result' && photo && result && (
        <View>
          <View style={styles.previewContainer}>
            <Image source={{ uri: photo }} style={styles.previewThumbnail} resizeMode="cover" />
            <View style={styles.previewOverlay}>
              <TouchableOpacity style={styles.overlayBtn} onPress={() => pickImage('camera')}>
                <Ionicons name="camera-outline" size={17} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.overlayBtn} onPress={() => pickImage('library')}>
                <Ionicons name="images-outline" size={17} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
          <AnalysisResult
            result={result}
            onDismiss={handleDismissResult}
            onSave={handleSave}
            isSaved={isSaved}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 1,
  },
  resetBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyArea: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
    textAlign: 'center',
  },
  emptySub: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 17,
  },
  actionRow: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: 14,
    overflow: 'hidden',
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  actionDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  previewContainer: {
    position: 'relative',
  },
  preview: {
    width: '100%',
    height: 200,
  },
  previewThumbnail: {
    width: '100%',
    height: 130,
  },
  previewOverlay: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    gap: 8,
  },
  overlayBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  analyzeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  analyzeBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  analyzingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    backgroundColor: Colors.primaryLight,
  },
  analyzingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 14,
    backgroundColor: Colors.secondaryLight,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: Colors.secondary,
    fontWeight: '500',
    lineHeight: 19,
  },
});
