import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MockupKind } from '../../data/portfolio';

/**
 * Illustrated, CSS-only UI preview for a project (no screenshots needed).
 * Everything scales with the container width via container query units.
 */
@Component({
  selector: 'app-project-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-mockup.html',
  styleUrl: './project-mockup.scss',
  host: { 'aria-hidden': 'true' },
})
export class ProjectMockup {
  readonly kind = input.required<MockupKind>();
  readonly color = input('#e11d2e');

  protected readonly gantt = [
    { s: 2, w: 34, label: 30 },
    { s: 22, w: 40, label: 44 },
    { s: 38, w: 30, label: 26 },
    { s: 52, w: 36, label: 38 },
    { s: 12, w: 22, label: 34 },
  ];

  protected readonly bills = [
    { a: 52, b: 22, paid: true },
    { a: 40, b: 30, paid: false },
    { a: 60, b: 18, paid: true },
    { a: 34, b: 26, paid: true },
    { a: 48, b: 20, paid: false },
  ];

  protected readonly stock = [62, 84, 45, 92, 70, 54];

  protected readonly stages = ['Purchase', 'Production', 'Inventory', 'Sales'];
  protected readonly inventory = [
    { c: '#f472b6', n: '1,240' },
    { c: '#60a5fa', n: '860' },
    { c: '#fbbf24', n: '2,015' },
    { c: '#34d399', n: '540' },
  ];
}
