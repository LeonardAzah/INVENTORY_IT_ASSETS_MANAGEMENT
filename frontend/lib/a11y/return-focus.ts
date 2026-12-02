'use client';

import { useMemo, useRef } from 'react';

/**
 * Gives the focus back to whatever opened a dialog when the dialog closes.
 *
 * Radix does this on its own only for a dialog opened by its own trigger element. Here
 * dialogs are opened by state (a button sets a flag, and the dialog is rendered), so
 * without this the focus would fall back to the top of the page on every close, and a
 * keyboard or screen-reader user would lose their place.
 *
 * Spread the result onto the dialog's content. If the opener is gone by then (a row
 * that was reloaded), the focus goes to the page's main region instead.
 */
export function useReturnFocus() {
  const opener = useRef<HTMLElement | null>(null);
  return useMemo(
    () => ({
      // Fired as the dialog mounts, before it takes the focus: whatever has it now opened the dialog.
      onOpenAutoFocus: () => {
        opener.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      },
      onCloseAutoFocus: (event: Event) => {
        event.preventDefault();
        const target = opener.current?.isConnected
          ? opener.current
          : document.getElementById('main');
        target?.focus();
      },
    }),
    [],
  );
}
