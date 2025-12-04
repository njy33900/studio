'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UploadCloud, File, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function DocumentTranslation() {
  const [file, setFile] = useState<File | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleTranslateDocument = () => {
    if (!file) return;

    setIsTranslating(true);
    // Simulate document translation
    setTimeout(() => {
      setIsTranslating(false);
      toast({
        title: '문서 번역 완료 (시뮬레이션)',
        description: `"${file.name}" 문서가 성공적으로 번역되었습니다.`,
      });
      // Here you would typically trigger a download or display the result
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>문서 번역</CardTitle>
        <CardDescription>PDF, DOCX, TXT 파일을 업로드하여 번역하세요.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center w-full gap-4">
          {!file ? (
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary/80"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold">클릭하여 업로드</span> 또는 파일을 드래그하세요
                </p>
                <p className="text-xs text-muted-foreground">PDF, DOCX, TXT (최대 5MB)</p>
              </div>
              <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.docx,.txt" />
            </label>
          ) : (
            <div className="w-full p-4 border rounded-lg bg-secondary/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <File className="w-6 h-6 text-primary" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{file.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
          <Button
            onClick={handleTranslateDocument}
            disabled={!file || isTranslating}
            className="w-full"
          >
            {isTranslating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            문서 번역하기
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
