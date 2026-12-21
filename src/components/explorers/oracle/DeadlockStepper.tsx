'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useApp, useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { Ltr } from '@/components/primitives/Ltr';
import { RichText } from '@/components/primitives/RichText';
import type { DeadlockScenario } from '@/types/oracle';
import { resolveSessionStatus, SessionLane } from './SessionLane';
import { WaitForGraph } from './WaitForGraph';

export interface DeadlockStepperProps {
  readonly deadlock: DeadlockScenario;
  readonly blocking: DeadlockScenario;
}

export function DeadlockStepper({ deadlock, blocking }: DeadlockStepperProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();
  const [mode, setMode] = useState<'deadlock' | 'blocking'>('deadlock');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const isRtl = prefs.dir === 'rtl';

  const scenario = mode === 'deadlock' ? deadlock : blocking;
  const total = scenario.steps.length;
  const safeIdx = Math.min(stepIdx, Math.max(0, total - 1));
  const currentStep = scenario.steps[safeIdx];

  useEffect(() => {
    if (!playing || total === 0) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= total - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  const switchScenario = (next: 'deadlock' | 'blocking') => {
    setMode(next);
    setStepIdx(0);
    setPlaying(false);
  };

  const handleStepKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const isNext = (isRtl && event.key === 'ArrowLeft') || (!isRtl && event.key === 'ArrowRight');
    const isPrev = (isRtl && event.key === 'ArrowRight') || (!isRtl && event.key === 'ArrowLeft');
    if (isNext) {
      event.preventDefault();
      setPlaying(false);
      setStepIdx((prev) => Math.min(total - 1, prev + 1));
    } else if (isPrev) {
      event.preventDefault();
      setPlaying(false);
      setStepIdx((prev) => Math.max(0, prev - 1));
    }
  };

  if (!currentStep) return null;

  return (
    <div className="space-y-4" onKeyDown={handleStepKeyDown}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={dict.oracle.tabs.deadlock}
          className="inline-flex flex-wrap items-center gap-1 rounded-[6px] border border-line bg-surface-2 p-0.5"
        >
          {(['deadlock', 'blocking'] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              aria-pressed={mode === sc}
              onClick={() => switchScenario(sc)}
              className={cn(
                'min-h-[44px] cursor-pointer rounded-[4px] px-3 text-xs font-medium transition-colors sm:min-h-[32px]',
                mode === sc ? 'bg-cta text-cta-fg' : 'text-fg-muted hover:text-fg',
              )}
            >
              {sc === 'deadlock' ? dict.oracle.scenarioDeadlock : dict.oracle.scenarioBlocking}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            aria-label={dict.oracle.prevStep}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[32px] sm:min-w-[32px]"
          >
            <ChevronLeft size={15} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
          </button>

          <button
            type="button"
            onClick={() => {
              const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              if (reduced) {
                setPlaying(false);
                setStepIdx((prev) => (prev >= total - 1 ? 0 : prev + 1));
                return;
              }
              if (safeIdx >= total - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] bg-cta px-3 text-xs font-medium text-cta-fg transition-colors hover:bg-cta-hover sm:min-h-[32px]"
          >
            {playing ? (
              <Pause size={13} strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Play size={13} strokeWidth={1.7} aria-hidden="true" />
            )}
            <span>{playing ? dict.oracle.pause : dict.oracle.play}</span>
          </button>

          <button
            type="button"
            disabled={safeIdx >= total - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((prev) => Math.min(total - 1, prev + 1));
            }}
            aria-label={dict.oracle.nextStep}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[32px] sm:min-w-[32px]"
          >
            <ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label={dict.oracle.reset}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[32px] sm:min-w-[32px]"
          >
            <RotateCcw size={13} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <span className="num ms-1 text-xs font-medium text-fg-muted">
            {dict.oracle.stepOf}{' '}
            <bdi dir="ltr">
              {safeIdx + 1} / {total}
            </bdi>
          </span>
        </div>
      </div>

      <div className="flex gap-1.5" role="group" aria-label={dict.oracle.stepOf}>
        {scenario.steps.map((st, idx) => (
          <button
            key={st.index}
            type="button"
            aria-label={`${dict.oracle.stepOf} ${idx + 1}`}
            aria-current={idx === safeIdx ? 'step' : undefined}
            onClick={() => {
              setPlaying(false);
              setStepIdx(idx);
            }}
            className="flex min-h-[44px] flex-1 cursor-pointer items-center sm:min-h-[24px]"
          >
            <span
              className={cn(
                'block h-2 w-full rounded-full transition-colors',
                idx === safeIdx
                  ? st.event === 'deadlock-detected'
                    ? 'bg-danger'
                    : 'bg-accent'
                  : idx < safeIdx
                    ? 'bg-line-strong'
                    : 'bg-line',
              )}
            />
          </button>
        ))}
      </div>

      <Ltr className="space-y-2.5">
        {scenario.sessions.map((session) => {
          const latestSql = [...scenario.steps]
            .slice(0, safeIdx + 1)
            .reverse()
            .find((s) => s.actor === session.id)?.sql;

          return (
            <SessionLane
              key={session.id}
              session={session}
              isActor={currentStep.actor === session.id}
              isDeadlock={currentStep.event === 'deadlock-detected'}
              status={resolveSessionStatus(currentStep, session.id)}
              latestSql={latestSql}
            />
          );
        })}
      </Ltr>

      <WaitForGraph sessions={scenario.sessions} step={currentStep} />

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-line bg-surface-2/40 px-4 py-3 text-xs"
      >
        <p className="max-w-[66ch] leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
          <RichText text={t(currentStep.narration)} />
        </p>

        {currentStep.proofAssetId ? (
          <a
            href="#specimen-gallery"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-medium text-accent-text underline decoration-accent/50 underline-offset-4 hover:text-fg sm:min-h-[32px]"
          >
            <span>{dict.oracle.proofCaptureLink}</span>
            <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
