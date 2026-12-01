import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

interface ViewTransitionDocument {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.doc.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  /** Toggle the theme with a circular reveal that grows from the click position. */
  toggle(event?: MouseEvent): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const apply = () => {
      this.doc.documentElement.setAttribute('data-theme', next);
      this.theme.set(next);
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage unavailable — theme still applies for this visit */
      }
    };

    const win = this.doc.defaultView;
    const vtDoc = this.doc as unknown as ViewTransitionDocument;
    const reduced = win?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!win || !vtDoc.startViewTransition || reduced) {
      apply();
      return;
    }

    const x = event?.clientX ?? win.innerWidth / 2;
    const y = event?.clientY ?? 0;
    const radius = Math.hypot(Math.max(x, win.innerWidth - x), Math.max(y, win.innerHeight - y));

    const transition = vtDoc.startViewTransition.call(this.doc, apply);
    transition.ready
      .then(() => {
        this.doc.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => undefined);
  }
}
