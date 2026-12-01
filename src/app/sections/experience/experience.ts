import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION, EXPERIENCE, HOBBIES, LANGUAGES } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [Icon, RevealDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly jobs = EXPERIENCE;
  protected readonly education = EDUCATION;
  protected readonly languages = LANGUAGES;
  protected readonly hobbies = HOBBIES;
  protected readonly fiveDots = [1, 2, 3, 4, 5];
}
