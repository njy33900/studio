import { Languages } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b md:p-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Languages className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">번역 도우미</h1>
      </div>
    </header>
  );
}
