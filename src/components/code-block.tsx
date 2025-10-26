'use client';

import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  className?: string;
}

export function CodeBlock({ code, className }: CodeBlockProps) {
  const { isCopied, copy } = useCopyToClipboard();

  return (
    <div className={cn("relative rounded-lg bg-card-foreground/5 dark:bg-card-foreground/10", className)}>
      <Button
        size="icon"
        variant="ghost"
        className="absolute right-2 top-2 h-7 w-7"
        onClick={() => copy(code.trim())}
      >
        {isCopied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
        <span className="sr-only">Copiar código</span>
      </Button>
      <pre className="font-code overflow-x-auto rounded-lg bg-transparent p-4 text-sm">
        <code className="text-foreground">{code.trim()}</code>
      </pre>
    </div>
  );
}
