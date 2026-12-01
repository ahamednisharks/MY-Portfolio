import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { PROJECTS, Project } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { ProjectMockup } from './project-mockup';

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective, ProjectMockup],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly selected = signal<Project | null>(null);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(project: Project): void {
    this.selected.set(project);
    const dlg = this.dialog().nativeElement;
    if (!dlg.open) dlg.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Close when the click lands on the backdrop (i.e. the <dialog> element itself). */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
