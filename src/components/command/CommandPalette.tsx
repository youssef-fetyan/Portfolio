'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { useApp, useDict } from '@/context/hooks';
import { copyToClipboard } from '@/lib/clipboard';
import {
  buildCommandItems,
  filterCommandItems,
  type CommandEntry,
  type CommandGroup,
} from '@/lib/command-items';
import { CommandFooter } from './CommandFooter';
import { CommandOptionRow } from './CommandOptionRow';

export interface CommandPaletteProps {
  readonly onClose: () => void;
  readonly onNotify: (message: string) => void;
}

const GROUP_ORDER: readonly CommandGroup[] = ['projects', 'actions', 'links'];

export default function CommandPalette({ onClose, onNotify }: CommandPaletteProps) {
  const router = useRouter();
  const { prefs, actions } = useApp();
  const dict = useDict();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const allItems = useMemo(
    () =>
      buildCommandItems({
        lang: prefs.lang,
        mode: prefs.mode,
        theme: prefs.theme,
        dict,
      }),
    [dict, prefs.lang, prefs.mode, prefs.theme],
  );

  const filtered = useMemo(() => filterCommandItems(allItems, query), [allItems, query]);
  const clampedActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1;

  const grouped = useMemo(() => {
    const map = new Map<CommandGroup, Array<{ readonly entry: CommandEntry; readonly index: number }>>();
    filtered.forEach((entry, index) => {
      const bucket = map.get(entry.group);
      if (bucket) bucket.push({ entry, index });
      else map.set(entry.group, [{ entry, index }]);
    });
    return GROUP_ORDER.map((group) => ({ group, items: map.get(group) ?? [] })).filter(
      (section) => section.items.length > 0,
    );
  }, [filtered]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) {
      dialog.showModal();
    }
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (dialog.open) {
        dialog.close();
      }
      previousFocusRef.current?.focus();
    };
  }, []);

  useEffect(() => {
    if (clampedActiveIndex < 0) return;
    itemRefs.current[clampedActiveIndex]?.scrollIntoView({ block: 'nearest' });
  }, [clampedActiveIndex]);

  const executeEntry = useCallback(
    async (entry: CommandEntry) => {
      onClose();
      switch (entry.action.kind) {
        case 'navigate':
          router.push(entry.action.href);
          break;
        case 'set-mode':
          actions.setMode(entry.action.mode);
          break;
        case 'switch-lang':
          actions.switchLang(entry.action.lang);
          break;
        case 'toggle-theme':
          actions.toggleTheme();
          break;
        case 'copy-email': {
          const ok = await copyToClipboard(entry.action.email);
          onNotify(ok ? dict.contact.toastEmailCopied : dict.contact.toastCopyFailed);
          break;
        }
        case 'open-external':
          window.open(entry.action.href, '_blank', 'noopener,noreferrer');
          break;
      }
    },
    [actions, dict.contact.toastCopyFailed, dict.contact.toastEmailCopied, onClose, onNotify, router],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Tab') {
      const first = inputRef.current;
      const last = closeBtnRef.current;
      if (first && last) {
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      }
      return;
    }

    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (
      event.key === 'Enter' &&
      document.activeElement === inputRef.current &&
      clampedActiveIndex >= 0
    ) {
      const chosen = filtered[clampedActiveIndex];
      if (chosen) {
        event.preventDefault();
        void executeEntry(chosen);
      }
    }
  };

  const groupHeading = (group: CommandGroup): string => {
    if (group === 'projects') return dict.command.groupProjects;
    if (group === 'actions') return dict.command.groupActions;
    return dict.command.groupLinks;
  };

  const activeDescendantId =
    clampedActiveIndex >= 0 ? `cmd-option-${clampedActiveIndex}` : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-label={dict.command.dialogLabel}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-x-0 top-[10vh] mx-auto w-[min(640px,92vw)] overflow-hidden rounded-[10px] border border-line-strong bg-surface p-0 text-fg shadow-2xl dark:shadow-none backdrop:bg-black/60"
    >
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
        <Search size={16} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-fg-subtle" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-listbox"
          aria-activedescendant={activeDescendantId}
          aria-autocomplete="list"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          placeholder={dict.command.placeholder}
          className="w-full bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
        />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={dict.command.closeLabel}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-fg-muted hover:bg-surface-2 hover:text-fg sm:h-8 sm:w-8"
        >
          <X size={15} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div
        id="command-palette-listbox"
        role="listbox"
        aria-label={dict.command.dialogLabel}
        className="max-h-[min(58vh,420px)] overflow-y-auto p-2"
      >
        {grouped.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-fg-subtle">{dict.command.emptyState}</p>
        ) : (
          grouped.map(({ group, items }) => (
            <div key={group} className="mb-2 last:mb-0">
              <p className="px-2.5 py-1.5 text-xs font-medium text-fg-subtle">
                {groupHeading(group)}
              </p>
              <div className="space-y-0.5">
                {items.map(({ entry, index }) => (
                  <CommandOptionRow
                    key={entry.id}
                    entry={entry}
                    index={index}
                    isActive={index === clampedActiveIndex}
                    buttonRef={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    onHover={() => setActiveIndex(index)}
                    onSelect={() => void executeEntry(entry)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <CommandFooter dict={dict} lang={prefs.lang} count={filtered.length} />
    </dialog>
  );
}
