import { Component } from '@angular/core';

import { skillGroups } from '../resume.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  readonly skillGroups = skillGroups;
}
