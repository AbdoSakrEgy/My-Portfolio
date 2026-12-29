import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  bootstrapWhatsapp,
  bootstrapGithub,
  bootstrapLinkedin,
  bootstrapGeoAltFill,
  bootstrapCopy,
  bootstrapCheckLg,
} from '@ng-icons/bootstrap-icons';
import { simpleGmail } from '@ng-icons/simple-icons';
import { Component, Input, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgIcon, ReactiveFormsModule],
  viewProviders: [
    provideIcons({
      bootstrapWhatsapp,
      bootstrapGithub,
      bootstrapLinkedin,
      bootstrapGeoAltFill,
      bootstrapCopy,
      bootstrapCheckLg,
      simpleGmail,
    }),
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  @Input() future = false;
  readonly info = Object.fromEntries(
    inject(PortfolioService)
      .getAboutMe()
      .info.map((x) => [x.name, x.value]),
  );
  readonly phone = this.info['Phone'].replace(/\D/g, '');
  copied = '';
  private timer?: ReturnType<typeof setTimeout>;
  async copy(key: string) {
    try {
      await navigator.clipboard.writeText(this.info[key]);
      this.copied = key;
    } catch {
      this.copied = 'failed';
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => (this.copied = ''), 2200);
  }
  ngOnDestroy() {
    clearTimeout(this.timer);
  }
  readonly form = new FormGroup({
    user_name: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
    user_email: new FormControl('', [Validators.required, Validators.email]),
    message: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
  });
  state: 'idle' | 'sending' | 'sent' | 'failed' | 'invalid' = 'idle';
  draft = '';
  async send(el: HTMLFormElement) {
    if (this.state === 'sending') return;
    if (this.form.invalid) {
      this.state = 'invalid';
      el.querySelector<HTMLElement>('.ng-invalid')?.focus();
      return;
    }
    this.state = 'sending';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form.getRawValue()),
      });
      if (!response.ok || !(await response.json()).sent) throw new Error('Delivery failed');
      this.form.reset();
      this.state = 'sent';
    } catch {
      const { user_name, user_email, message } = this.form.getRawValue();
      const body = [message, '', user_name, user_email].join('\r\n');
      this.draft = 'mailto:' + this.info['Email'] + '?subject=Portfolio%20contact&body=' + encodeURIComponent(body);
      this.state = 'failed';
    }
  }
}
