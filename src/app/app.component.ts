import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  CERTIFICATIONS, EDUCATION, JOBS, PROFILE, PROJECTS, SKILLS,
} from './portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly profile = PROFILE;
  readonly skills = SKILLS;
  readonly jobs = JOBS;
  readonly projects = PROJECTS;
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
  readonly year = new Date().getFullYear();

  /** Which job is expanded in the experience list. */
  readonly openJob = signal(0);

  toggle(i: number): void {
    this.openJob.update((cur) => (cur === i ? -1 : i));
  }
}
