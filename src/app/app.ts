import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Footer } from './sections/footer/footer';
import { Hero } from './sections/hero/hero';
import { Marquee } from './sections/marquee/marquee';
import { Navbar } from './sections/navbar/navbar';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Marquee, Skills, About, Experience, Projects, Contact, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-navbar />
    <main id="main">
      <app-hero />
      <app-marquee />
      <app-skills />
      <app-about />
      <app-experience />
      <app-projects />
      <app-contact />
    </main>
    <app-footer />
  `,
  styles: `
    .skip-link {
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 100;
      padding: 10px 16px;
      border-radius: 10px;
      font-weight: 700;
      color: #fff;
      background: var(--accent);
      transform: translateY(-200%);
      transition: transform 0.2s ease;
    }
    .skip-link:focus {
      transform: none;
    }
  `,
})
export class App {}
