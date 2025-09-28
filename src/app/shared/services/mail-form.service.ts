import { computed, inject, Injectable, signal } from '@angular/core';
import { MailForm } from '../interfaces/mail-form';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmailDraft } from '../interfaces/email-draft';

interface MailFormState {
  firstGeneration: boolean;
}
@Injectable({
  providedIn: 'root',
})
export class MailFormService {
  http = inject(HttpClient);
  apiUrl = 'https://localhost:7269/ai/draft';
  private state = signal<MailFormState>({
    firstGeneration: false,
  });

  firstGeneration = computed(() => this.state().firstGeneration);

  postMailForm(mailForm: MailForm) {
    this.http.post(this.apiUrl, mailForm).subscribe({
      next: (response) => {
        console.log('Mail form submitted successfully:', response);
      },
      error: (error) => {
        console.error('Error submitting mail form:', error);
      },
    });
  }

  generateDraft(form: MailForm): Observable<EmailDraft> {
    this.state.update((state) => ({ ...state, firstGeneration: true }));
    return this.http.post<EmailDraft>(this.apiUrl, form, {
      withCredentials: true,
    });
  }
}
