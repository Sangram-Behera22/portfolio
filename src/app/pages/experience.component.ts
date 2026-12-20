import { Component } from '@angular/core';

import { experience, profile } from '../resume.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  readonly experience = experience;
  readonly profile = profile;
}
