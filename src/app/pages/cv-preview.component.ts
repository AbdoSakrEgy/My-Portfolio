import { Component, ElementRef, Input, NgZone, OnDestroy, ViewChild, afterNextRender, signal } from '@angular/core';
import type { PDFDocumentLoadingTask } from 'pdfjs-dist';

@Component({
  selector: 'app-cv-preview',
  standalone: true,
  template: `
    <div #pages></div>
    @if (status()) {
      <p role="status">{{ status() }}</p>
    }
  `,
  styles: `
    :host { display: block; }
    p { margin: 0; padding: 2rem; background: white; color: #333; text-align: center; }
  `,
})
export class CvPreviewComponent implements OnDestroy {
  @Input({ required: true }) src!: string;
  @ViewChild('pages') pages!: ElementRef<HTMLDivElement>;
  readonly status = signal('Loading CV…');
  private readonly controller = new AbortController();
  private task?: PDFDocumentLoadingTask;

  constructor(private readonly zone: NgZone) {
    afterNextRender(() => void this.render());
  }

  private async render() {
    const { signal } = this.controller;
    try {
      const [pdfjs, response] = await Promise.all([
        import('pdfjs-dist/legacy/build/pdf.mjs'),
        fetch(this.src, { signal, cache: 'no-cache' }),
      ]);
      if (!response.ok) throw new Error('CV unavailable');
      const data = await response.arrayBuffer();
      if (signal.aborted) return;
      pdfjs.GlobalWorkerOptions.workerSrc = '/assets/pdfjs/pdf.worker.min.mjs';
      this.task = pdfjs.getDocument({ data, isEvalSupported: false });
      const pdf = await this.task.promise;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        if (signal.aborted) return;
        const scale = 2160 / page.getViewport({ scale: 1 }).width;
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.setAttribute('aria-label', 'CV page ' + i);
        canvas.setAttribute('role', 'img');
        await page.render({ canvas, viewport }).promise;
        if (signal.aborted) return;
        this.pages.nativeElement.appendChild(canvas);
        this.zone.run(() => this.status.set(''));
        page.cleanup();
      }
    } catch {
      if (!signal.aborted) {
        this.zone.run(() => this.status.set('Could not load the CV. Please use View online.'));
      }
    }
  }

  ngOnDestroy() {
    this.controller.abort();
    void this.task?.destroy();
  }
}
