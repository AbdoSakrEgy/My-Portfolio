import { Component, Input, inject } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';
@Component({
  selector: 'app-resume',
  standalone: true,
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})
export class ResumeComponent {
  @Input() future = false;
  private service = inject(PortfolioService);
  readonly tabs = ['Experience', 'Education', 'Certifications', 'Skills', 'About Me'];
  readonly tones = ['#ec856c', '#f4c76a', '#96ce82', '#84cbec', '#d89ad6'];
  readonly glass = ['#91f8ef', '#f0d49c', '#75ccf1', '#b5ebe6', '#a4c0df'];
  readonly experience = this.service.getExperience();
  readonly education = this.service.getEducation();
  readonly certificates = this.service.getCertifications();
  readonly skills = this.service.getSkills();
  readonly about = this.service.getAboutMe();
  active = 0;
}
