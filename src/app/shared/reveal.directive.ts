import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

export type RevealDirection = 'up' | 'left' | 'right' | 'scale' | 'fade' | '';

/**
 * Fades/slides an element in the first time it scrolls into view.
 * Usage: <div appReveal="left" [revealDelay]="120">
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class RevealDirective {
  readonly appReveal = input<RevealDirection>('');
  readonly revealDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      el.dataset['reveal'] = this.appReveal() || 'up';
      el.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);

      if (typeof IntersectionObserver === 'undefined') {
        el.classList.add('is-visible');
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.classList.add('is-visible');
            io.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
