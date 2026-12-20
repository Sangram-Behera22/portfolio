import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { NavbarComponent } from './components/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly isDark = signal(this.loadTheme());

  constructor(private readonly router: Router) {
    this.applyTheme(this.isDark());
  }

  get routeLabel(): string {
    const path = this.router.url.split('?')[0].replace(/^\/|\/$/g, '');
    return path || 'home';
  }

  toggleTheme(): void {
    this.isDark.update((value) => !value);
    this.applyTheme(this.isDark());
  }

  private loadTheme(): boolean {
    if (typeof window === 'undefined') return false;

    const savedTheme = window.localStorage.getItem('portfolio-theme');
    return savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private applyTheme(isDark: boolean): void {
    if (typeof document === 'undefined') return;

    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }
}
