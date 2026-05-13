'use client';

import { useEffect } from 'react';
import { useThemeToggle } from '@/hooks/use-theme-toggle';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { isDark } = useThemeToggle();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = isDark ? 'dim' : 'corporate';
    }
  }, [isDark]);

  return <>{children}</>;
}
