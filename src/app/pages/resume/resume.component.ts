import { Component, Input, inject } from '@angular/core';
import {
  CareerProject,
  Experience,
  PortfolioService,
} from '../../services/portfolio.service';
@Component({
  selector: 'app-resume',
  standalone: true,
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})
export class ResumeComponent {
  @Input() future = false;
  @Input() motionPending = false;
  private service = inject(PortfolioService);
  readonly tabs = [
    'About Me',
    'Career Journey',
    'Skills',
    'Certifications',
    'Education',
  ];
  readonly tones = ['#ec856c', '#f4c76a', '#96ce82', '#84cbec', '#d89ad6'];
  readonly glass = ['#91f8ef', '#f0d49c', '#75ccf1', '#b5ebe6', '#a4c0df'];
  readonly careerJourney: {
    name: string;
    roles?: Experience[];
    projects?: CareerProject[];
  }[] = [
    { name: 'Experience', roles: this.service.getExperience() },
    { name: 'Internships', roles: this.service.getInternships() },
    { name: 'Self Study', projects: this.service.getSelfStudy() },
  ];
  readonly education = this.service.getEducation();
  readonly certificates = this.service.getCertifications();
  readonly skills = this.service.getSkills();
  readonly about = this.service.getAboutMe();
  readonly aboutInfo = this.about.info.filter(({ name }) => name !== 'Phone' && name !== 'Email');
  active = 0;
}
