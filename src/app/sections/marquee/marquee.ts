import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MARQUEE_ITEMS } from '../../data/portfolio';

@Component({
  selector: 'app-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="band" aria-label="Technologies I work with">
      <div class="track">
        @for (copy of [0, 1]; track copy) {
          <ul [attr.aria-hidden]="copy === 1 ? 'true' : null">
            @for (item of items; track item) {
              <li>
                <span>{{ item }}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
              </li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      overflow: hidden;
    }
    .band {
      padding: 22px 0;
      background: var(--ink);
      color: var(--ink-text);
      border-block: 1px solid var(--border);
      mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    }
    .track {
      display: flex;
      width: max-content;
      animation: scroll 38s linear infinite;
    }
    .band:hover .track {
      animation-play-state: paused;
    }
    ul {
      display: flex;
      flex-shrink: 0;
    }
    li {
      display: flex;
      align-items: center;
      gap: 36px;
      padding-right: 36px;
      font-size: clamp(20px, 2.6vw, 30px);
      font-weight: 800;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    li:nth-child(even) span {
      color: transparent;
      -webkit-text-stroke: 1.2px var(--ink-text);
    }
    svg {
      width: 22px;
      height: 22px;
      fill: var(--accent);
    }
    @keyframes scroll {
      to {
        transform: translateX(-50%);
      }
    }
  `,
})
export class Marquee {
  protected readonly items = MARQUEE_ITEMS;
}
