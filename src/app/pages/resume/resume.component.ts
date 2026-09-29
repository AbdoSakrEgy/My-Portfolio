import { Component, inject, ViewEncapsulation } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionLogoAngular, ionLogoReact } from '@ng-icons/ionicons';
import { hugeAdobeXd } from '@ng-icons/huge-icons';
import { bootstrapGit } from '@ng-icons/bootstrap-icons';
import {
  simpleTailwindcss,
  simpleRedux,
  simpleReactrouter,
  simpleReacthookform,
  simpleDaisyui,
  simpleNextdotjs,
  simpleNgrx,
  simpleBootstrap,
  simpleI18next,
  simplePostman,
  simpleNodedotjs,
  simpleExpress,
  simpleNestjs,
  simpleGraphql,
  simpleMysql,
  simpleMongodb,
  simpleMongoose,
  simpleSequelize,
  simpleGithub,
  simpleClevercloud,
  simplePhpmyadmin,
  simpleFigma,
  simpleCloudinary,
  simpleMoodle,
  simpleGooglegemini,
  simpleMdbook,
} from '@ng-icons/simple-icons';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [NgIcon, MatTooltipModule],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
  viewProviders: [
    provideIcons({
      ionLogoAngular,
      ionLogoReact,
      bootstrapGit,
      hugeAdobeXd,
      simpleTailwindcss,
      simpleRedux,
      simpleReactrouter,
      simpleReacthookform,
      simpleDaisyui,
      simpleNextdotjs,
      simpleNgrx,
      simpleBootstrap,
      simpleI18next,
      simplePostman,
      simpleNodedotjs,
      simpleExpress,
      simpleNestjs,
      simpleGraphql,
      simpleMysql,
      simpleMongodb,
      simpleMongoose,
      simpleSequelize,
      simpleGithub,
      simpleClevercloud,
      simplePhpmyadmin,
      simpleFigma,
      simpleCloudinary,
      simpleMoodle,
      simpleGooglegemini,
      simpleMdbook,
    }),
  ],
  encapsulation: ViewEncapsulation.None, // Disable view encapsulation
})
export class ResumeComponent {
  private portfolioService = inject(PortfolioService);

  selectedOption = 'experience';

  experience = this.portfolioService.getExperience();
  education = this.portfolioService.getEducation();
  certifications = this.portfolioService.getCertifications();
  skills = this.portfolioService.getSkills();
  aboutMe = this.portfolioService.getAboutMe();

  selectOption(option: string) {
    this.selectedOption = option;
  }
}
