import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { PROFILE, socialLinks, yearsOfExperience } from '../../data/portfolio';
import { AngularLogo } from '../../shared/angular-logo';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [Icon, AngularLogo, RevealDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly profile = PROFILE;
  protected readonly socials = socialLinks();
  protected readonly years = yearsOfExperience();
  protected readonly typed = signal(PROFILE.roles[0]);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const roles = this.profile.roles;
      let roleIndex = 0;
      let charIndex = roles[0].length;
      let deleting = true;
      let timer: ReturnType<typeof setTimeout>;

      const step = () => {
        const word = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        this.typed.set(word.slice(0, charIndex));

        let delay = deleting ? 45 : 90;
        if (!deleting && charIndex === word.length) {
          deleting = true;
          delay = 2200;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 350;
        }
        timer = setTimeout(step, delay);
      };

      timer = setTimeout(step, 2600);
      destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }
}
