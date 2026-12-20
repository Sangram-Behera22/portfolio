import { Component } from '@angular/core';

import { profile } from '../resume.data';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly profile = profile;
  readonly highlights = [
    { value: '4+ yrs', label: 'Experience' },
    { value: 'AWS', label: 'Cloud' },
    { value: 'Angular', label: 'Frontend' },
    { value: 'Full Stack', label: 'Focus' },
  ];
}
