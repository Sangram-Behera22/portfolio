import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  @Input() isDark = false;
  @Output() themeToggle = new EventEmitter<void>();

  readonly mobileOpen = signal(false);

  readonly links = [
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/experience', label: 'Experience' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  closeMenu(): void {
    this.mobileOpen.set(false);
  }

  toggleMenu(): void {
    this.mobileOpen.update((open) => !open);
  }

  toggleTheme(): void {
    this.themeToggle.emit();
  }
}
