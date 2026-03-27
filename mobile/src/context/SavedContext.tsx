import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AnalysisResult as AnalysisResultType } from '../services/openai';

export interface SavedScan {
  id: string;
  imageUri: string;
  result: AnalysisResultType;
  topic: string;
  savedAt: string;
}

interface SavedContextType {
  savedScans: SavedScan[];
  saveScan: (imageUri: string, result: AnalysisResultType) => void;
  removeScan: (id: string) => void;
}

const SavedContext = createContext<SavedContextType>({
  savedScans: [],
  saveScan: () => {},
  removeScan: () => {},
});

const KNOWN_TOPICS = ['Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry'];

function detectTopic(concepts: string[]): string {
  for (const concept of concepts) {
    for (const topic of KNOWN_TOPICS) {
      if (concept.toLowerCase().includes(topic.toLowerCase())) return topic;
    }
  }
  return 'Math';
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const [savedScans, setSavedScans] = useState<SavedScan[]>([]);

  const saveScan = (imageUri: string, result: AnalysisResultType) => {
    const scan: SavedScan = {
      id: Date.now().toString(),
      imageUri,
      result,
      topic: detectTopic(result.concepts),
      savedAt: formatDate(new Date()),
    };
    setSavedScans((prev) => [scan, ...prev]);
  };

  const removeScan = (id: string) => {
    setSavedScans((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SavedContext.Provider value={{ savedScans, saveScan, removeScan }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
