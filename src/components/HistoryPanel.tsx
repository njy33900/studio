'use client';

import { History, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslationHistory, type Translation } from '@/hooks/use-translation-history';
import { languages } from '@/lib/languages';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

type HistoryPanelProps = {
  onHistoryItemClick: (item: Translation) => void;
};

const getLanguageLabel = (value: string) => {
  return languages.find(l => l.value === value)?.label || value;
};

export function HistoryPanel({ onHistoryItemClick }: HistoryPanelProps) {
  const { history, loading, clearHistory } = useTranslationHistory();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5" />
          <CardTitle className="text-lg">번역 기록</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={clearHistory} disabled={history.length === 0}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardHeader>
      <Separator />
      <CardContent className="p-0 flex-1">
        <ScrollArea className="h-[500px]">
          {loading ? (
            <div className="p-4 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ))}
            </div>
          ) : history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-4 text-center">
              <History className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <p className="text-sm text-muted-foreground">번역 기록이 없습니다.</p>
              <p className="text-xs text-muted-foreground">번역을 시작하면 여기에 기록이 표시됩니다.</p>
            </div>
          ) : (
            <div className="p-2">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onHistoryItemClick(item)}
                  className="w-full text-left p-2 rounded-md hover:bg-secondary transition-colors"
                >
                  <div className="text-xs text-muted-foreground mb-1">
                    {getLanguageLabel(item.fromLang)} &rarr; {getLanguageLabel(item.toLang)}
                  </div>
                  <p className="text-sm font-medium truncate">{item.fromText}</p>
                  <p className="text-sm text-muted-foreground truncate">{item.toText}</p>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
