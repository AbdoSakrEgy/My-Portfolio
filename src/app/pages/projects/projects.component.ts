import { Component, Input, inject, ElementRef, ViewChild } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';
@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  @Input() future = false;
  @ViewChild('files') files!: ElementRef<HTMLElement>;
  readonly items = inject(PortfolioService).getProjects();
  index = -1;
  previousImage = '';
  direction = 1;
  private offset = 0;
  select(index: number) {
    const files = this.files.nativeElement;
    if (this.index < 0) this.offset = files.scrollTop;
    const previous = this.index;
    this.previousImage = previous < 0 ? '' : this.items[previous].projectImage;
    this.index = index;
    requestAnimationFrame(() => {
      if (index < 0) {
        files.scrollTop = this.offset;
        files.querySelectorAll('button')[previous]?.focus({ preventScroll: true });
      } else {
        files.scrollTop = 0;
        if (previous < 0) files.querySelector('h2')?.focus({ preventScroll: true });
      }
    });
  }
  step(by: number) {
    this.direction = by;
    this.select((this.index + this.items.length + by) % this.items.length);
  }
}
