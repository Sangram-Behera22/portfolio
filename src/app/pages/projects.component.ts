import { Component } from '@angular/core';

import { projects } from '../resume.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  readonly projects = projects;
}
