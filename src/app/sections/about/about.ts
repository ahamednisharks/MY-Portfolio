import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE, PROJECTS, SKILLS, yearsOfExperience } from '../../data/portfolio';
import { CountUpDirective } from '../../shared/count-up.directive';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

type Token = [kind: 'k' | 'v' | 's' | 'p' | 'b' | 'c' | 'n', text: string];

const str = (s: string): Token => ['s', `'${s}'`];
const list = (items: string[]): Token[] => [
  ['p', '['],
  ...items.flatMap((item, i): Token[] => (i ? [['p', ', '], str(item)] : [str(item)])),
  ['p', ']'],
];

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective, CountUpDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly years = yearsOfExperience();
  protected readonly projectCount = PROJECTS.length;
  protected readonly techCount = SKILLS.length;

  /** Syntax-highlighted lines for the code card. */
  protected readonly code: { indent: number; tokens: Token[] }[] = [
    { indent: 0, tokens: [['c', '// about.ts']] },
    { indent: 0, tokens: [['k', 'const '], ['v', 'developer'], ['p', ' = {']] },
    { indent: 1, tokens: [['n', 'name'], ['p', ': '], str('Ahamed Nishar'), ['p', ',']] },
    { indent: 1, tokens: [['n', 'role'], ['p', ': '], str('Full-Stack Developer'), ['p', ',']] },
    { indent: 1, tokens: [['n', 'based'], ['p', ': '], str('Tamil Nadu, India'), ['p', ',']] },
    { indent: 1, tokens: [['n', 'stack'], ['p', ': '], ...list(['Angular', 'Node.js', 'PostgreSQL']), ['p', ',']] },
    { indent: 1, tokens: [['n', 'loves'], ['p', ': '], ...list(['Clean UI', 'Solid APIs']), ['p', ',']] },
    { indent: 1, tokens: [['n', 'hobbies'], ['p', ': '], ...list(['DIY', 'Cooking', 'Strategy games']), ['p', ',']] },
    { indent: 1, tokens: [['n', 'openToWork'], ['p', ': '], ['b', 'true'], ['p', ',']] },
    { indent: 0, tokens: [['p', '};']] },
  ];
}
