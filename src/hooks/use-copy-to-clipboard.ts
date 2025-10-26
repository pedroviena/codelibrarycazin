"use client";

import { useState, useCallback } from 'react';

export function useCopyToClipboard() {
  const [isCopied, setIsCopied] = useState(false);

  const copy = useCallback((text: string) => {
    if (typeof window === 'undefined' || !navigator.clipboard) {
      console.warn('API de área de transferência não disponível');
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Falha ao copiar texto: ', err);
    });
  }, []);

  return { isCopied, copy };
}
