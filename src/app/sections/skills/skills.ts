import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS, Skill, TOOLS } from '../../data/portfolio';
import { AngularLogo } from '../../shared/angular-logo';
import { Icon, IconName } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [Icon, AngularLogo, RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly skills = SKILLS;
  protected readonly tools = TOOLS;

  protected badgeText(s: Skill): string | null {
    return 'text' in s.badge ? s.badge.text : null;
  }

  protected badgeInk(s: Skill): string {
    return 'ink' in s.badge && s.badge.ink ? s.badge.ink : '#fff';
  }

  protected badgeIcon(s: Skill): IconName | null {
    return 'icon' in s.badge ? s.badge.icon : null;
  }
}
