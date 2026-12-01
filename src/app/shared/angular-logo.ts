import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-angular-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg viewBox="0 0 250 250" aria-hidden="true" focusable="false">
    <path fill="#fff" d="M125 30 31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1z" opacity=".18" />
    <path
      fill="#fff"
      d="M125 52.1 66.8 182.6h21.7l11.7-29.2h49.4l11.7 29.2h21.7L125 52.1zm17 83.3h-34l17-40.9 17 40.9z"
    />
  </svg>`,
  styles: `
    :host {
      display: inline-block;
      width: 24px;
      height: 24px;
      line-height: 0;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class AngularLogo {}
