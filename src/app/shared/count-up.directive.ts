import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Animates a number from 0 to the target the first time it becomes visible. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');
  readonly duration = input(1600);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    let frame = 0;

    afterNextRender(() => {
      const target = this.appCountUp();
      const suffix = this.suffix();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced || typeof IntersectionObserver === 'undefined') {
        el.textContent = `${target}${suffix}`;
        return;
      }
      el.textContent = `0${suffix}`;

      const run = () => {
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / this.duration());
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      };

      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            run();
            io.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => {
        io.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
