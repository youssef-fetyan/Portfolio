'use client';

import { useSyncExternalStore } from 'react';
import { Search } from 'lucide-react';
import { useDict, useUi } from '@/context/hooks';
import { Kbd } from '@/components/primitives/Kbd';

const noopSubscribe = () => () => {};

function getShortcutSnapshot(): string {
  return typeof navigator !== 'undefined' && /mac|iphone|ipad/i.test(navigator.platform)
    ? '⌘K'
    : 'Ctrl K';
}

function getShortcutServerSnapshot(): string {
  return 'Ctrl K';
}

export function CommandTrigger() {
  const { ui, actions } = useUi();
  const dict = useDict();
  const shortcutLabel = useSyncExternalStore(
    noopSubscribe,
    getShortcutSnapshot,
    getShortcutServerSnapshot,
  );

  return (
    <button
      type="button"
      onClick={() => actions.setPaletteOpen(true)}
      aria-label={dict.controls.openCommand}
      aria-haspopup="dialog"
      aria-expanded={ui.paletteOpen}
      className="hidden h-[34px] cursor-pointer items-center gap-2 rounded-[6px] border border-line bg-surface px-2.5 text-xs text-fg-muted transition-colors duration-150 hover:border-line-strong hover:text-fg sm:inline-flex"
    >
      <Search size={14} strokeWidth={1.6} aria-hidden="true" />
      <Kbd className="border-line/80 bg-surface-2 px-1.5 py-0.5 text-xs">
        {shortcutLabel}
      </Kbd>
    </button>
  );
}
