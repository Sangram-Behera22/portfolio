import { Routes } from '@angular/router';

import { AboutComponent } from './pages/about.component';
import { ContactComponent } from './pages/contact.component';
import { ExperienceComponent } from './pages/experience.component';
import { HomeComponent } from './pages/home.component';
import { ProjectsComponent } from './pages/projects.component';
import { SkillsComponent } from './pages/skills.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Sangram Behera — Software Developer' },
  { path: 'about', component: AboutComponent, title: 'About — Sangram Behera' },
  { path: 'skills', component: SkillsComponent, title: 'Skills — Sangram Behera' },
  { path: 'experience', component: ExperienceComponent, title: 'Experience — Sangram Behera' },
  { path: 'projects', component: ProjectsComponent, title: 'Projects — Sangram Behera' },
  { path: 'contact', component: ContactComponent, title: 'Contact — Sangram Behera' },
  { path: '**', redirectTo: '' },
];
