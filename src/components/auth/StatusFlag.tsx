'use client';

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

/**
 * Anclora Design System pattern "status flag" (anclora-design-system/docs/components/status-flag.md): a contextual
 * incident marker that sits out of flow inside `.ac-status-flag-anchor`, next to an action. The message is a floating
 * bubble shown on hover, on keyboard focus and, on touch devices, on tap. It never changes the size of the form or
 * moves another element. Render it only while there is an incident.
 */
export function StatusFlag({ title, message, tone = 'warning', testId = 'status-flag' }: { title: string; message: string; tone?: 'warning' | 'danger' | 'info'; testId?: string }) {
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event: PointerEvent) => { if (root.current && !root.current.contains(event.target as Node)) close(); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown); };
  }, [open, close]);

  // Touch toggles on tap; mouse and keyboard rely on hover / :focus-visible (no script needed).
  const lastPointer = useRef('mouse');
  const onPointerDown = (event: ReactPointerEvent) => { lastPointer.current = event.pointerType; };

  return (
    <span ref={root} className="ac-status-flag" data-tone={tone} data-open={open ? 'true' : 'false'} data-testid={testId}>
      <button
        type="button"
        className="ac-status-flag__trigger"
        aria-label={title}
        aria-describedby={`${id}-bubble`}
        onPointerDown={onPointerDown}
        onClick={() => { if (lastPointer.current === 'touch') setOpen((value) => !value); }}
        onKeyDown={(event) => { if (event.key === 'Escape') event.currentTarget.blur(); }}
        onBlur={close}
        data-testid={`${testId}-trigger`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </button>
      <span id={`${id}-bubble`} role="tooltip" className="ac-status-flag__bubble" data-testid={`${testId}-bubble`}>{message}</span>
      <span role="status" className="ac-status-flag__sr">{message}</span>
    </span>
  );
}

export default StatusFlag;
