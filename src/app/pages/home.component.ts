import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { profile } from '../resume.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly profile = profile;
  readonly highlights = [
    { icon: '< >', label: 'Full Stack' },
    { icon: '4+', label: '4+ years' },
    { icon: 'AWS', label: 'AWS + DevOps' },
    { icon: 'DB', label: 'Database design' },
  ];
}
