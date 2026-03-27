import { Component, OnInit } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  bootstrapGithub,
  bootstrapArrowUpRight,
  bootstrapArrowLeft,
  bootstrapArrowRight,
} from '@ng-icons/bootstrap-icons';
import { PortfolioService, Project } from '../../services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgIcon],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  viewProviders: [
    provideIcons({
      bootstrapGithub,
      bootstrapArrowUpRight,
      bootstrapArrowLeft,
      bootstrapArrowRight,
    }),
  ],
})
export class ProjectsComponent implements OnInit {
  selectedProject = 0;
  projects: Project[] = [];
  
  constructor(private portfolioService: PortfolioService) {}
  
  ngOnInit() {
    this.projects = this.portfolioService.getProjects();
  }

  previous() {
    if (this.selectedProject > 0) {
      this.selectedProject--;
    }
  }
  next() {
    if (this.selectedProject < this.projects.length - 1) {
      this.selectedProject++;
    }
  }
}
