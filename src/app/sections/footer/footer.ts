import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NAV_LINKS, PROFILE, socialLinks } from '../../data/portfolio';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container top">
        <a class="brand" href="#home">
          <span class="mark">{{ profile.initials }}</span>
          <span>
            <strong>{{ profile.firstName }} {{ profile.lastName }}</strong>
            <small>{{ profile.role }} · Angular · Node.js · PostgreSQL</small>
          </span>
        </a>

        <nav aria-label="Footer">
          @for (link of links; track link.id) {
            <a [href]="'#' + link.id">{{ link.label }}</a>
          }
        </nav>

        <ul class="social">
          @for (s of socials; track s.label) {
            <li>
              <a
                class="icon-btn"
                [href]="s.url"
                [attr.target]="s.external ? '_blank' : null"
                [attr.rel]="s.external ? 'noopener noreferrer' : null"
                [attr.aria-label]="s.label"
              >
                <app-icon [name]="s.icon" />
              </a>
            </li>
          }
        </ul>
      </div>

      <div class="container bottom">
        <p>© {{ year }} {{ profile.fullName }}. All rights reserved.</p>
        <p class="made">Designed &amp; built with <span class="heart">♥</span> using Angular</p>
        <a class="to-top" href="#home" aria-label="Back to top"><app-icon name="arrow-up" /></a>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      border-top: 1px solid var(--border);
      background: var(--bg);
    }
    .top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      padding-block: 40px 32px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      line-height: 1.25;
    }
    .brand strong {
      display: block;
      font-weight: 800;
    }
    .brand small {
      font-size: 12.5px;
      color: var(--muted);
    }
    .mark {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border-radius: 12px;
      font-weight: 800;
      font-size: 15px;
      color: #fff;
      background: linear-gradient(135deg, var(--accent-2), var(--accent-600));
      transform: rotate(-6deg);
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 22px;
    }
    nav a {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-2);
      transition: color 0.2s ease;
    }
    nav a:hover {
      color: var(--accent);
    }
    .social {
      display: flex;
      gap: 10px;
    }
    .bottom {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 24px;
      padding-block: 22px;
      border-top: 1px solid var(--border);
      font-size: 13.5px;
      color: var(--muted);
    }
    .made {
      margin-left: auto;
    }
    .heart {
      color: var(--accent);
    }
    .to-top {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      color: #fff;
      background: var(--accent);
      box-shadow: var(--shadow-accent);
      transition: transform 0.3s var(--ease);
    }
    .to-top:hover {
      transform: translateY(-4px);
    }
    .to-top app-icon {
      width: 18px;
      height: 18px;
    }
    @media (max-width: 640px) {
      .made {
        margin-left: 0;
      }
    }
  `,
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly links = NAV_LINKS;
  protected readonly socials = socialLinks();
  protected readonly year = new Date().getFullYear();
}
