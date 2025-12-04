'use client';

import { useState, useTransition } from 'react';
import { ArrowRightLeft, Sparkles, Loader2, Clipboard, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { LanguageSelector } from './LanguageSelector';
import { useTranslationHistory, type Translation } from '@/hooks/use-translation-history';
import { useToast } from '@/hooks/use-toast';
import { getImprovedText } from '@/lib/actions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

type TextTranslationProps = {
  translation: Omit<Translation, 'id' | 'timestamp'>;
  setTranslation: (translation: Omit<Translation, 'id' | 'timestamp'>) => void;
};

export function TextTranslation({ translation, setTranslation }: TextTranslationProps) {
  const [isTranslating, startTranslation] = useTransition();
  const [isImproving, startImproving] = useTransition();
  const { addHistoryItem } = useTranslationHistory();
  const { toast } = useToast();
  const [showImprovementDialog, setShowImprovementDialog] = useState(false);
  const [improvedText, setImprovedText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTranslation({ ...translation, fromText: e.target.value });
  };

  const handleSwapLanguages = () => {
    setTranslation({
      fromLang: translation.toLang,
      toLang: translation.fromLang,
      fromText: translation.toText,
      toText: translation.fromText,
    });
  };

  const handleTranslate = () => {
    if (!translation.fromText.trim()) return;

    startTranslation(() => {
      // AI번역 대신 모의 번역
      const mockTranslatedText = `[번역됨: ${translation.fromLang} -> ${translation.toLang}] ${translation.fromText}`;
      const newTranslation = { ...translation, toText: mockTranslatedText };
      setTranslation(newTranslation);
      addHistoryItem(newTranslation);
      toast({ title: '번역 완료', description: '텍스트가 성공적으로 번역되었습니다.' });
    });
  };

  const handleImproveText = () => {
    if (!translation.fromText.trim()) return;

    startImproving(async () => {
      try {
        const result = await getImprovedText({
          text: translation.fromText,
          language: translation.fromLang,
        });
        setImprovedText(result);
        setShowImprovementDialog(true);
      } catch (error) {
        toast({
          title: '오류',
          description: error instanceof Error ? error.message : '문맥 개선 중 오류가 발생했습니다.',
          variant: 'destructive',
        });
      }
    });
  };
  
  const handleApplyImprovement = () => {
    setTranslation({ ...translation, fromText: improvedText });
    setShowImprovementDialog(false);
    toast({
      title: '적용 완료',
      description: '개선된 텍스트가 입력창에 적용되었습니다.',
    });
  };

  const handleCopyToClipboard = () => {
    if (!translation.toText) return;
    navigator.clipboard.writeText(translation.toText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Card>
        <CardContent className="p-0">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col p-4">
              <LanguageSelector
                value={translation.fromLang}
                onChange={(value) => setTranslation({ ...translation, fromLang: value })}
              />
              <Separator className="my-4" />
              <div className="relative flex-1">
                <Textarea
                  placeholder="번역할 텍스트를 입력하세요..."
                  value={translation.fromText}
                  onChange={handleInputChange}
                  className="h-full min-h-[200px] resize-none border-0 p-0 focus-visible:ring-0 shadow-none"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleImproveText}
                  disabled={isImproving || !translation.fromText.trim()}
                  className="absolute bottom-2 right-2"
                >
                  {isImproving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4 text-accent" />
                  )}
                  AI 문맥 개선
                </Button>
              </div>
            </div>
            <div className="relative flex flex-col p-4 bg-secondary/30 md:border-l">
              <div className="absolute top-1/2 -left-5 -translate-y-1/2 hidden md:block">
                  <Button variant="outline" size="icon" onClick={handleSwapLanguages} className="rounded-full shadow-md">
                      <ArrowRightLeft className="h-4 w-4" />
                  </Button>
              </div>
              <LanguageSelector
                value={translation.toLang}
                onChange={(value) => setTranslation({ ...translation, toLang: value })}
              />
              <Separator className="my-4" />
              <div className="relative flex-1">
                <Textarea
                  readOnly
                  placeholder="번역 결과"
                  value={translation.toText}
                  className="h-full min-h-[200px] resize-none border-0 p-0 focus-visible:ring-0 shadow-none bg-transparent"
                />
                 {translation.toText && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleCopyToClipboard}
                      className="absolute bottom-2 right-2 text-muted-foreground"
                    >
                      {copied ? <Check className="h-4 w-4 text-accent" /> : <Clipboard className="h-4 w-4" />}
                    </Button>
                  )}
              </div>
            </div>
          </div>
          <div className="border-t p-4 flex justify-between items-center">
             <Button variant="ghost" className="md:hidden" onClick={handleSwapLanguages}>
                <ArrowRightLeft className="mr-2 h-4 w-4" /> 언어 전환
            </Button>
            <div className="md:hidden flex-1" />
            <Button
              onClick={handleTranslate}
              disabled={isTranslating || !translation.fromText.trim()}
              className="w-full md:w-auto"
            >
              {isTranslating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              번역하기
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showImprovementDialog} onOpenChange={setShowImprovementDialog}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>AI 문맥 개선 제안</DialogTitle>
            <DialogDescription>
              AI가 번역 품질을 높이기 위해 문맥을 더 자연스럽게 개선했습니다.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="original-text" className="text-muted-foreground">원본 텍스트</Label>
                <div id="original-text" className="mt-2 rounded-md border p-3 min-h-[100px] text-sm">
                  {translation.fromText}
                </div>
              </div>
              <div>
                <Label htmlFor="improved-text" className="text-accent">개선된 텍스트</Label>
                <div id="improved-text" className="mt-2 rounded-md border border-accent bg-accent/10 p-3 min-h-[100px] text-sm">
                  {improvedText}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowImprovementDialog(false)}>무시</Button>
            <Button onClick={handleApplyImprovement}>적용하기</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
