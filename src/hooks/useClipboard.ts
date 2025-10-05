import { useState, useCallback } from 'react';

interface UseClipboardReturn {
  copied: boolean;
  copy: (text: string) => Promise<void>;
  error: string | null;
}

export const useClipboard = (timeout: number = 2000): UseClipboardReturn => {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copy = useCallback(async (text: string) => {
    try {
      if (!navigator.clipboard) {
        // 降级处理：使用传统方法
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      } else {
        await navigator.clipboard.writeText(text);
      }
      
      setError(null);
      setCopied(true);
      
      // 重置状态
      setTimeout(() => setCopied(false), timeout);
    } catch (err) {
      setError('复制失败，请手动复制');
      setCopied(false);
      console.error('复制到剪贴板失败:', err);
    }
  }, [timeout]);

  return { copied, copy, error };
};