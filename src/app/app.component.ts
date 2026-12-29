import {
  Component,
  ElementRef,
  ViewChild,
  HostListener,
  inject,
  afterNextRender,
  signal,
  OnDestroy,
  NgZone,
} from '@angular/core';
import { PortfolioService } from './services/portfolio.service';
import { ContactComponent } from './pages/contact/contact.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ResumeComponent } from './pages/resume/resume.component';

type Section = 'projects' | 'resume' | 'contact' | 'cv';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactComponent, ProjectsComponent, ResumeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnDestroy {
  @ViewChild('panel') panel!: ElementRef<HTMLDialogElement>;
  @ViewChild('desk') desk!: ElementRef<HTMLElement>;
  readonly panelScale = signal(1);
  @HostListener('window:resize')
  sizeDialogs() {
    // Match the proportions of the approved 1272 × 858 reference without shrinking small screens.
    this.panelScale.set(Math.max(1, Math.min(innerWidth / 1272, innerHeight / 755)));
  }
  readonly zoom = signal(100);
  private readonly projects = inject(PortfolioService).getProjects();
  readonly cards = signal(this.projects.slice(0, 1).map(project => ({ project })));
  readonly turns = signal(0);

  spinIndex() {
    if (!this.future() || this.busy() || this.projects.length < 2) return;
    const current = this.cards()[0].project;
    const others = this.projects.filter(project => project !== current);
    const next = others[Math.floor(Math.random() * others.length)];
    const sequence = this.reduced()
      ? [next]
      : [next, ...others.filter(project => project !== next).slice(0, 2), current];
    // Each pass needs new DOM nodes so even repeated cards flip again.
    this.cards.set(sequence.map(project => ({ project })));
    this.turns.update(value => value + 1);
  }

  readonly eras = [0, 1];
  readonly future = signal(false);
  readonly pressing = signal(false);
  readonly busy = signal(false);
  readonly section = signal<Section | null>(null);
  readonly ready = signal(false);
  readonly year = signal(1990);
  private frame = 0;
  private destroyClasp?: () => void;
  private closing = false;
  private opener?: HTMLElement;
  private reduced() {
    return matchMedia('(prefers-reduced-motion:reduce)').matches;
  }

  constructor(private zone: NgZone) {
    afterNextRender(() =>
      this.zone.run(() => {
        this.sizeDialogs();
        this.sync();
        const layers = Array.from(this.desk.nativeElement.querySelectorAll('img'));
        Promise.all(layers.map((im) => im.decode().catch(() => undefined))).then(() => {
          this.drawTube();
          this.zone.runOutsideAngular(() => this.prepareClasp());
          this.ready.set(true);
        });
      }),
    );
  }
  private prepareClasp() {
    const book = this.desk.nativeElement.querySelector<HTMLButtonElement>('#resume')!;
    const layer = book.querySelector<HTMLElement>('.layer')!;
    const source = layer.querySelector('img')!;
    const canvas = layer.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    const strap = document.createElement('canvas');
    strap.width = canvas.width;
    strap.height = canvas.height;
    const texture = strap.getContext('2d');
    if (!ctx || !texture || !source.naturalWidth) return;

    // Trace the leather and button together from the original book image.
    const outline = [
      [269, 111], [273, 103], [284, 98], [318, 95], [328, 96], [334, 103],
      [339, 143], [333, 136], [322, 131], [282, 132], [273, 128], [269, 122],
    ];
    texture.beginPath();
    for (const [x, y] of outline) texture.lineTo(x, y);
    texture.closePath();
    texture.clip();
    texture.drawImage(source, 0, 0);

    const draw = (opening: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const detach = Math.min(1, opening / 0.32);
      const curl = Math.max(0, (opening - 0.32) / 0.68);
      const hinge = 339;
      for (let x = 269; x < hinge; x++) {
        // The anchor stays fixed. The curve grows toward the free end.
        const distance = (hinge - x) / (hinge - 269);
        const lift = 7 * detach * distance ** 2 + 27 * curl * distance ** 0.95;
        const pull = 4 * curl * distance ** 2;
        ctx.drawImage(strap, x, 94, 2, 51, x + pull, 94 - lift, 2, 51);
      }
    };
    draw(0);
    layer.classList.add('clasp-ready');

    let position = 0;
    let animation = 0;
    const move = (target: number) => {
      cancelAnimationFrame(animation);
      if (this.reduced() || position === target) return;
      const initial = position;
      const start = performance.now();
      const duration = 275 * Math.abs(target - initial);
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        position = initial + (target - initial) * (0.5 - 0.5 * Math.cos(Math.PI * progress));
        draw(position);
        if (progress < 1) animation = requestAnimationFrame(tick);
      };
      animation = requestAnimationFrame(tick);
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && !this.future()) move(1);
    };
    const leave = () => move(0);
    book.addEventListener('pointerenter', enter);
    book.addEventListener('pointerleave', leave);
    this.destroyClasp = () => {
      book.removeEventListener('pointerenter', enter);
      book.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(animation);
    };
  }
  private drawTube() {
    const desk = this.desk.nativeElement;
    const source = desk.querySelector<HTMLImageElement>('.monitor img')!;
    const canvas = desk.querySelector<HTMLCanvasElement>('.tube')!;
    const ctx = canvas.getContext('2d');
    if (!ctx || !source.naturalWidth) return;
    // Warp just the phosphor area. The plastic housing and the controls stay still.
    ctx.drawImage(source, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(435, 120);
    ctx.lineTo(435, 270);
    ctx.lineTo(425, 335);
    ctx.lineTo(350, 343);
    ctx.lineTo(350, 475);
    ctx.lineTo(616, 475);
    ctx.lineTo(616, 120);
    ctx.closePath();
    ctx.clip();
    ctx.translate(365, 160);
    ctx.scale(1.052, 1.068);
    ctx.drawImage(source, -365, -160);
    ctx.restore();
    const src = ctx.getImageData(0, 0, 760, 641).data;
    const frame = ctx.createImageData(760, 641);
    for (let y = 103; y < 477; y++)
      for (let x = 84; x < 623; x++) {
        const u = (x - 353) / 269,
          v = (y - 290) / 187;
        const sx = x - 8 * u * (1 - u * u) * (1 - v * v),
          sy = y - 9 * v * (1 - u * u);
        const i = 4 * (Math.floor(sy) * 760 + Math.floor(sx)),
          j = 4 * (y * 760 + x);
        const a = sx % 1,
          b = sy % 1;
        for (let k = 0; k < 3; k++) {
          const n = i + k;
          frame.data[j + k] =
            (1 - b) * ((1 - a) * src[n] + a * src[n + 4]) + b * ((1 - a) * src[n + 3040] + a * src[n + 3044]);
        }
        frame.data[j + 3] = 255;
      }
    ctx.putImageData(frame, 0, 0);
  }
  ngOnDestroy() {
    this.destroyClasp?.();
    if (this.frame) cancelAnimationFrame(this.frame);
  }
  toggle() {
    if (this.busy() || this.pressing() || !this.ready()) return;
    const next = !this.future();
    if (this.reduced()) {
      this.future.set(next);
      this.year.set(next ? 2050 : 1990);
      return;
    }
    this.pressing.set(true);
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed < 185) {
        this.frame = requestAnimationFrame(tick);
        return;
      }
      if (this.pressing()) {
        this.pressing.set(false);
        this.busy.set(true);
        this.future.set(next);
      }
      const t = Math.min(1, (elapsed - 185) / 2000);
      this.year.set(Math.round(1990 + 60 * (next ? t : 1 - t)));
      if (t < 1) this.frame = requestAnimationFrame(tick);
      else this.busy.set(false);
    };
    this.frame = requestAnimationFrame(tick);
  }
  follow(e: PointerEvent) {
    if (!this.future() || this.reduced() || e.pointerType !== 'mouse') return;
    const eye =
      this.section() === 'contact'
        ? this.panel.nativeElement.querySelector<HTMLElement>('.bot')
        : this.desk.nativeElement.querySelector<HTMLElement>('.face');
    if (!eye) return;
    const rect = eye.getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2,
      dy = e.clientY - rect.top - rect.height / 2;
    const distance = Math.hypot(dx, dy, 80);
    eye.style.setProperty('--x', (dx / distance) * 108 + '%');
    eye.style.setProperty('--y', (dy / distance) * 37 + '%');
  }
  open(key: Section) {
    if (this.busy() || this.pressing() || this.section()) return;
    history.pushState({ desk: true }, '', '#' + key);
    this.sync();
  }
  close() {
    if (this.closing) return;
    if (history.state?.desk) history.back();
    else {
      history.replaceState(null, '', '#home');
      this.sync();
    }
  }
  private origin() {
    const a = this.opener!.getBoundingClientRect(),
      b = this.panel.nativeElement.getBoundingClientRect();
    return (
      'translate(' +
      (a.left + a.width / 2 - b.left - b.width / 2) +
      'px,' +
      (a.top + a.height / 2 - b.top - b.height / 2) +
      'px) scale(.1)'
    );
  }
  @HostListener('window:hashchange')
  sync() {
    const key = location.hash.slice(1).toLowerCase();
    const panel = this.panel.nativeElement;
    if (key === 'projects' || key === 'contact' || key === 'cv' || key === 'resume') {
      this.closing = false;
      if (key === 'cv') this.zoom.set(100);
      this.section.set(key);
      this.opener = this.desk.nativeElement.querySelector<HTMLButtonElement>('#' + key)!;
      requestAnimationFrame(() => {
        if (this.section() !== key || this.closing) return;
        if (!panel.open) panel.showModal();
        if (!this.reduced())
          panel.animate(
            [
              {
                opacity: 0,
                transform:
                  this.origin() +
                  (key === 'projects'
                    ? ' scaleY(.3)'
                    : key === 'cv'
                      ? ' rotate(-6deg)'
                      : ' perspective(1200px) rotateX(30deg) scaleX(.45)'),
              },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 520, easing: 'cubic-bezier(.18,.83,.28,1)' },
          );
      });
    } else if (this.section()) {
      this.closing = true;
      const finish = () => {
        if (!this.closing) return;
        panel.close();
        this.section.set(null);
        this.closing = false;
        this.opener?.focus({ preventScroll: true });
      };
      if (this.reduced() || !panel.open) finish();
      else
        panel.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: this.origin() },
          ],
          { duration: 270, easing: 'ease-in' },
        ).onfinish = finish;
    }
  }
}
