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
import { CvPreviewComponent } from './pages/cv-preview.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ResumeComponent } from './pages/resume/resume.component';

type Section = 'projects' | 'resume' | 'contact' | 'cv';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CvPreviewComponent, ContactComponent, ProjectsComponent, ResumeComponent],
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
  readonly cvUrl = 'assets/Abdulrahim cv/Abdulrahim Sakr cv.pdf';
  readonly zoom = signal(100);
  private readonly portfolio = inject(PortfolioService);
  private readonly projects = this.portfolio.getProjects();
  readonly diskProjects = this.projects.slice(0, 2);
  readonly screenProfile = this.portfolio.screenProfile;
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
  readonly previewMoving = signal(false);
  private previewOpening?: Animation;
  readonly ready = signal(false);
  readonly starting = signal(true);
  readonly year = signal(2001);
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
        try {
          if (sessionStorage.getItem('desk-era') === '2050') {
            this.future.set(true);
            this.year.set(2050);
          }
        } catch {
          // The desk still works when browser storage is unavailable.
        }
        this.sizeDialogs();
        this.sync();
        const layers = Array.from(this.desk.nativeElement.querySelectorAll('img'));
        Promise.all(layers.map((im) => im.decode().catch(() => undefined))).then(() => {
          this.drawTube();
          this.prepareTyping(false)(Infinity);
          this.prepareTyping(true)(Infinity);
          this.zone.runOutsideAngular(() => this.prepareClasp());
          this.ready.set(true);
          // Let the decoded desk paint under the blackout before starting the clock.
          this.zone.runOutsideAngular(() => {
            requestAnimationFrame(() => requestAnimationFrame(() => this.startIntro()));
          });
        });
      }),
    );
  }
  private previewFrame = 0;
  private previewClasp?: (target: number) => void;
  private intro: Animation[] = [];
  private finishTyping?: () => void;

  @HostListener('window:pointerdown')
  @HostListener('window:keydown')
  @HostListener('window:wheel')
  skipIntro() {
    if (!this.starting()) return;
    this.endPreview();
    this.finishTyping?.();
    this.finishTyping = undefined;
    this.starting.set(false);
    for (const animation of this.intro) animation.cancel();
    this.intro = [];
  }

  private startIntro() {
    if (!this.starting() || this.reduced() || this.section()) {
      this.zone.run(() => this.skipIntro());
      return;
    }
    const main = this.desk.nativeElement.parentElement!;
    const cue = (selector: string, at: number, duration: number, frames: Keyframe[], easing = 'ease-in-out') => {
      const animation = main.querySelector(selector)!.animate(frames, {
        delay: at, duration, fill: 'both', easing,
      });
      this.intro.push(animation);
      return animation;
    };
    const uncover = (selector: string, at: number, duration: number) =>
      cue(selector, at, duration, [{opacity: 1}, {opacity: 0}]);

    // One clock for the blackout, the faint pulse, the room and the control preview.
    const roomStart = 2500;
    const screenStart = roomStart + 800;
    const typingStart = screenStart + (this.future() ? 1300 : 900);
    const type = this.prepareTyping(this.future());
    type(0);
    this.finishTyping = () => type(Infinity);
    const previewStart = typingStart + Math.max(2700,
      (Array.from(this.screenProfile.name).length + Array.from(this.screenProfile.title).length) * 75);
    const duration = previewStart + 1500;
    const pulses = [250, 1200].flatMap(start => [
      {offset: start / duration, opacity: 1, easing: 'ease-in-out'},
      {offset: (start + 350) / duration, opacity: .84, easing: 'ease-in-out'},
      {offset: (start + 700) / duration, opacity: 1},
    ]);
    const clock = cue('.startup-shade', 0, duration, [
      {offset: 0, opacity: 1},
      ...pulses,
      {offset: roomStart / duration, opacity: 1, easing: 'ease-in-out'},
      {offset: (roomStart + 1800) / duration, opacity: 0},
      {offset: 1, opacity: 0},
    ], 'linear');
    if (this.future()) {
      cue('.wave', roomStart + 350, 1350, [{maskPosition: '100% 0'}, {maskPosition: '0 0'}]);
      this.drawProjectionBackdrop();
      uncover('.projection-backdrop', screenStart + 1350, 220);
      cue('.projector-start', screenStart - 180, 1650, [
        {opacity: 0}, {opacity: 1, offset: .28}, {opacity: 0},
      ]);
      uncover('.projector-base', screenStart + 180, 280);
      cue('.hologram', screenStart + 150, 1280, [
        {maskPosition: '0 0%', opacity: 0},
        {maskPosition: '0 26%', opacity: .95, offset: .21},
        {maskPosition: '0 100%', opacity: 1},
      ]);
    } else {
      uncover('.power-led', roomStart + 600, 300);
      cue('.crt-line', screenStart, 700, [
        {opacity: 0, transform: 'scaleX(.1)'}, {opacity: 1, transform: 'scaleX(1)'}, {opacity: 0},
      ]);
      uncover('.glass', screenStart + 700, 420);
      uncover('.portrait', screenStart + 500, 1450);
    }

    // Sort on screen, since mobile rearranges the desk.
    const controls = Array.from(this.desk.nativeElement.querySelectorAll<HTMLElement>(
      '#resume, #projects, #cv, #contact, .switch'
    ));
    const center = (control: HTMLElement) => {
      const rect = control.getBoundingClientRect();
      return rect.left + rect.width / 2;
    };
    let next = 0;
    const preview = () => {
      const time = Number(clock.currentTime);
      type(time - typingStart);
      if (time >= previewStart + 1000) {
        this.endPreview();
        return;
      }
      if (time >= previewStart && next === 0) controls.sort((a, b) => center(a) - center(b));
      while (next < controls.length && time >= previewStart + 100 * next) {
        const control = controls[next++];
        control.classList.add('preview');
        if (control.id === 'projects' && this.future()) this.zone.run(() => this.spinIndex());
        if (control.id === 'resume' && !this.future()) this.previewClasp?.(1);
      }
      this.previewFrame = requestAnimationFrame(preview);
    };
    this.previewFrame = requestAnimationFrame(preview);
    clock.onfinish = () => this.zone.run(() => this.skipIntro());
  }

  // The room artwork has a transparent cutout around the entire projector.
  // Continue the window, wall and desk underneath it until the display forms.
  private drawProjectionBackdrop() {
    const desk = this.desk.nativeElement;
    const room = desk.querySelector<HTMLImageElement>('.room.later')!;
    const canvas = desk.querySelector<HTMLCanvasElement>('.projection-backdrop')!;
    const ctx = canvas.getContext('2d');
    if (!ctx || !room.naturalWidth) return;
    ctx.translate(-478, -7);
    ctx.drawImage(room, 1238, 115, 35, 329, 478, 7, 760, 437);
    ctx.drawImage(room, 1238, 444, 35, 59, 478, 444, 760, 59);
    ctx.drawImage(room, 1080, 503, 53, 123, 478, 503, 760, 123);
    // Match the mullions above the screen and carry the city down to the sill.
    ctx.drawImage(room, 486, 108, 364, 4, 486, 115, 364, 195);
    const haze = ctx.createLinearGradient(0, 120, 0, 310);
    haze.addColorStop(0, 'rgba(7,32,52,0)');
    haze.addColorStop(.65, '#0b293f');
    haze.addColorStop(1, '#041523');
    ctx.fillStyle = haze;
    ctx.fillRect(486, 120, 364, 190);
    for (const [x, y, width] of [
      [490, 204, 46], [533, 120, 27], [560, 193, 37], [600, 153, 43],
      [647, 180, 30], [678, 120, 34], [718, 120, 36], [764, 197, 41],
    ]) {
      ctx.fillStyle = '#061b2bb3';
      ctx.fillRect(x, y, width, 310 - y);
      for (let row = y + 5; row < 300; row += 9) {
        for (let col = x + 4; col < x + width - 3; col += 6) {
          const seed = Math.sin(row * col);
          if (seed < .46) continue;
          ctx.fillStyle = seed > .95 ? '#ffc5838c' : '#74b5c64f';
          ctx.fillRect(col, row, 2, 3);
        }
      }
    }
    for (const x of [496, 580, 758, 791, 823]) {
      ctx.drawImage(room, x, 108, 16, 6, x, 115, 16, 195);
    }
    ctx.drawImage(room, 479, 301, 6, 143, 478, 301, 372, 143);
  }

  // Replace the baked lettering with profile text while retaining the screen texture.
  private prepareTyping(future: boolean) {
    const desk = this.desk.nativeElement;
    const source = desk.querySelector<HTMLImageElement | HTMLCanvasElement>(
      future ? '.monitor .later img' : '.tube'
    )!;
    const canvas = desk.querySelector<HTMLCanvasElement>(future ? '.later .glyph-cover' : '.retro-typing')!;
    const ctx = canvas.getContext('2d');
    if (!ctx || (source instanceof HTMLImageElement && !source.naturalWidth)) return (_elapsed: number) => {};

    const rows = future
      ? [[184, 241, 50, 393], [242, 299, 50, 234], [303, 340, 54, 326]]
      : [[178, 230, 115, 430], [231, 291, 115, 287], [301, 336, 118, 385]];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const [top, bottom, left, right] of rows) {
      const width = right - left;
      ctx.drawImage(source, left, top - 2, width, 2, left, top, width, bottom - top);
      for (let y = top; y < bottom; y++) {
        ctx.globalAlpha = (y - top) / (bottom - top);
        ctx.drawImage(source, left, bottom, width, 1, left, y, width, 1);
      }
      ctx.globalAlpha = 1;
    }
    const background = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const { name, title } = this.screenProfile;
    const split = name.lastIndexOf(' ');
    const lines = [split < 0 ? name : name.slice(0, split), split < 0 ? '' : name.slice(split + 1), title];
    const font = future ? 'Arial, sans-serif' : '"Courier New", monospace';
    const size = future ? 57 : 54;
    let shown = -1;
    return (elapsed: number) => {
      let remaining = Math.min(Array.from(name + title).length, Math.max(0, Math.floor(elapsed / 75)));
      if (remaining === shown) return;
      shown = remaining;
      ctx.putImageData(background, 0, 0);
      lines.forEach((line, index) => {
        const letters = Array.from(line);
        ctx.font = index === 2 ? `24px ${font}` : `bold ${size}px ${font}`;
        ctx.fillStyle = future ? '#fff2dc' : '#a1ffb2';
        ctx.fillText(letters.slice(0, Math.max(0, remaining)).join(''),
          rows[index][2] + 6, rows[index][1] - 8, index === 2 ? 265 : 315);
        remaining -= letters.length;
      });
    };
  }

  private endPreview() {
    if (!this.previewFrame) return;
    cancelAnimationFrame(this.previewFrame);
    this.previewFrame = 0;
    this.desk.nativeElement.querySelectorAll('.preview').forEach(control => {
      control.classList.remove('preview');
      if (control.id === 'resume' && !this.future()) this.previewClasp?.(0);
    });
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
      const duration = (this.starting() ? 440 : 275) * Math.abs(target - initial);
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        position = initial + (target - initial) * (0.5 - 0.5 * Math.cos(Math.PI * progress));
        draw(position);
        if (progress < 1) animation = requestAnimationFrame(tick);
      };
      animation = requestAnimationFrame(tick);
    };
    this.previewClasp = move;
    const enter = (event: PointerEvent) => {
      if (!this.starting() && event.pointerType === 'mouse' && !this.future()) move(1);
    };
    const leave = () => { if (!this.starting()) move(0); };
    book.addEventListener('pointerenter', enter);
    book.addEventListener('pointerleave', leave);
    this.destroyClasp = () => {
      this.previewClasp = undefined;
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
    this.skipIntro();
    this.destroyClasp?.();
    if (this.frame) cancelAnimationFrame(this.frame);
  }
  private setEra(future: boolean) {
    this.future.set(future);
    try {
      sessionStorage.setItem('desk-era', future ? '2050' : '2001');
    } catch {
      // Changing eras does not depend on browser storage.
    }
  }

  toggle() {
    if (this.busy() || this.pressing() || !this.ready()) return;
    const next = !this.future();
    if (this.reduced()) {
      this.setEra(next);
      this.year.set(next ? 2050 : 2001);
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
        this.setEra(next);
      }
      const t = Math.min(1, (elapsed - 185) / 2000);
      this.year.set(Math.round(2001 + (2050 - 2001) * (next ? t : 1 - t)));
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
      const isPreview = key === 'resume' || key === 'cv';
      this.previewMoving.set(isPreview && !this.reduced());
      if (key === 'cv') this.zoom.set(100);
      this.skipIntro();
      this.section.set(key);
      this.opener = this.desk.nativeElement.querySelector<HTMLButtonElement>('#' + key)!;
      requestAnimationFrame(() => {
        if (this.section() !== key || this.closing) return;
        if (!panel.open) panel.showModal();
        if (!this.reduced()) {
          const opening = panel.animate(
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
          if (isPreview) {
            this.previewOpening = opening;
            const content = panel.querySelector('app-resume .spread, .cv .pages');
            const motion = [opening, ...(content?.getAnimations() ?? [])];
            void Promise.allSettled(motion.map(animation => animation.finished)).then(() => {
              if (this.previewOpening === opening && !this.closing) this.previewMoving.set(false);
            });
          }
        } else if (isPreview) {
          this.previewMoving.set(false);
        }
      });
    } else if (this.section()) {
      this.closing = true;
      if (this.section() === 'resume' || this.section() === 'cv') this.previewMoving.set(true);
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
