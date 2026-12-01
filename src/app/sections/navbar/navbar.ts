import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NAV_LINKS, PROFILE } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { ThemeService } from '../../shared/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly theme = inject(ThemeService);

  protected readonly active = signal('home');
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  private readonly progress = viewChild.required<ElementRef<HTMLElement>>('progress');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Scroll state + progress bar, updated outside change detection for smoothness.
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          const max = document.documentElement.scrollHeight - window.innerHeight;
          this.progress().nativeElement.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
          this.scrolled.set(y > 24);
          ticking = false;
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Scroll-spy: highlight the nav link of the section in the middle of the viewport.
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const link of this.links) {
        const section = document.getElementById(link.id);
        if (section) io.observe(section);
      }

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        io.disconnect();
      });
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
