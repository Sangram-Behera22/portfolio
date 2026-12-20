import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

import { profile } from '../resume.data';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly profile = profile;
  readonly focusAreas = [
    {
      icon: 'API',
      title: 'Backend APIs',
      description: 'Scalable Node.js, Express.js, and TypeScript services.',
    },
    {
      icon: 'DB',
      title: 'Data & performance',
      description: 'PostgreSQL, MySQL, MongoDB, and Redis.',
    },
    {
      icon: 'AWS',
      title: 'Cloud & deployment',
      description: 'AWS, Docker, Linux, Nginx, and CI/CD.',
    },
    {
      icon: 'RBAC',
      title: 'Secure access',
      description: 'JWT, OAuth 2.0, RBAC, and API security.',
    },
  ];
  form: ContactForm = { name: '', email: '', message: '' };
  sending = false;
  sent = false;
  sentName = '';
  errorMessage = '';

  async handleSubmit(): Promise<void> {
    this.sending = true;
    this.sent = false;
    this.errorMessage = '';

    try {
      const templateParams = {
        name: this.form.name,
        email: this.form.email,
        message: this.form.message,
      };
      await emailjs.send('service_0nuryh5', 'template_d7p5tyi', templateParams, {
        publicKey: 'vtJOlWuvNOwv_Un5y',
      });
      await emailjs.send('service_0nuryh5', 'template_mmsg9rw', templateParams, {
        publicKey: 'vtJOlWuvNOwv_Un5y',
      });

      this.sentName = this.form.name.trim().split(/\s+/)[0] || 'there';
      this.sent = true;
      this.form = { name: '', email: '', message: '' };
    } catch (error: unknown) {
      console.error('Email error:', error);
      this.errorMessage = 'Unable to send your message. Please try again or email me directly.';
    } finally {
      this.sending = false;
    }
  }
}
