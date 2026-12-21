'use client';

import { Moon, Sun } from 'lucide-react';
import { useApp, useDict } from '@/context/hooks';
import { IconButton } from '@/components/primitives/IconButton';

export function ThemeToggle() {
  const { actions } = useApp();
  const dict = useDict();

  return (
    <IconButton label={dict.controls.toggleTheme} onClick={actions.toggleTheme}>
      {/* CSS-driven icon swap avoids any hydration mismatch with pre-paint data-theme */}
      <Sun
        size={16}
        strokeWidth={1.5}
        aria-hidden="true"
        className="hidden dark:inline"
      />
      <Moon
        size={16}
        strokeWidth={1.5}
        aria-hidden="true"
        className="inline dark:hidden"
      />
    </IconButton>
  );
}
