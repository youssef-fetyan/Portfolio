'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useHotkey, useUi } from '@/context/hooks';

const CommandPalette = dynamic(() => import('./CommandPalette'), {
  ssr: false,
});

export function CommandPaletteHost() {
  const { ui, actions } = useUi();
  const [toast, setToast] = useState<string | null>(null);

  const togglePalette = useCallback(() => {
    actions.setPaletteOpen(!ui.paletteOpen);
  }, [actions, ui.paletteOpen]);

  useHotkey('k', togglePalette, { metaOrCtrl: true });

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleClose = useCallback(() => {
    actions.setPaletteOpen(false);
  }, [actions]);

  return (
    <>
      {ui.paletteOpen ? (
        <CommandPalette onClose={handleClose} onNotify={setToast} />
      ) : null}

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 rounded-[8px] border border-accent/60 bg-surface px-4 py-2.5 text-xs font-medium text-fg shadow-lg dark:shadow-none"
        >
          {toast}
        </div>
      ) : null}
    </>
  );
}
