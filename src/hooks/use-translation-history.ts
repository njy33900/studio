'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

export type Translation = {
  id: string;
  fromLang: string;
  toLang: string;
  fromText: string;
  toText: string;
  timestamp: number;
};

const HISTORY_KEY = 'translation_history';
const MAX_HISTORY_ITEMS = 50;

export function useTranslationHistory() {
  const [history, setHistory] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(HISTORY_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to load history from localStorage', error);
      toast({
        title: '오류',
        description: '번역 기록을 불러오는 데 실패했습니다.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const saveHistory = useCallback((newHistory: Translation[]) => {
    try {
      setHistory(newHistory);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    } catch (error) {
      console.error('Failed to save history to localStorage', error);
      toast({
        title: '오류',
        description: '번역 기록을 저장하는 데 실패했습니다.',
        variant: 'destructive',
      });
    }
  }, [toast]);

  const addHistoryItem = useCallback((item: Omit<Translation, 'id' | 'timestamp'>) => {
      const newHistoryItem: Translation = {
        ...item,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };
      
      const updatedHistory = [newHistoryItem, ...history]
        .slice(0, MAX_HISTORY_ITEMS);
        
      saveHistory(updatedHistory);
    }, [history, saveHistory]
  );

  const clearHistory = useCallback(() => {
    saveHistory([]);
    toast({
      title: '성공',
      description: '번역 기록이 모두 삭제되었습니다.',
    });
  }, [saveHistory, toast]);

  return { history, loading, addHistoryItem, clearHistory };
}
