'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { HistoryPanel } from '@/components/HistoryPanel';
import { TextTranslation } from '@/components/TextTranslation';
import { DocumentTranslation } from '@/components/DocumentTranslation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, FileText } from 'lucide-react';
import type { Translation } from '@/hooks/use-translation-history';

export default function Home() {
  const [currentTranslation, setCurrentTranslation] = useState<Omit<Translation, 'id' | 'timestamp'>>({
    fromLang: 'ko',
    toLang: 'en',
    fromText: '안녕하세요, 오늘 기분이 어떠신가요?',
    toText: '',
  });

  const handleHistoryItemClick = (item: Translation) => {
    setCurrentTranslation({
      fromLang: item.fromLang,
      toLang: item.toLang,
      fromText: item.fromText,
      toText: item.toText,
    });
  };
  
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6 lg:p-8">
        <div className="grid flex-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Tabs defaultValue="text" className="flex-1">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="text">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  텍스트 번역
                </TabsTrigger>
                <TabsTrigger value="document">
                  <FileText className="mr-2 h-4 w-4" />
                  문서 번역
                </TabsTrigger>
              </TabsList>
              <TabsContent value="text" className="mt-4">
                <TextTranslation
                  translation={currentTranslation}
                  setTranslation={setCurrentTranslation}
                />
              </TabsContent>
              <TabsContent value="document" className="mt-4">
                <DocumentTranslation />
              </TabsContent>
            </Tabs>
          </div>
          <div className="lg:col-span-1">
            <HistoryPanel onHistoryItemClick={handleHistoryItemClick} />
          </div>
        </div>
      </main>
    </div>
  );
}
