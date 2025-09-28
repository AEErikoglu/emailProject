import { Component, inject, signal } from '@angular/core';
import { FormComponent } from './ui/form.component';
import { MatCardModule } from '@angular/material/card';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatChipInputEvent } from '@angular/material/chips';
import { MailForm } from '../shared/interfaces/mail-form';
import { MailFormService } from '../shared/services/mail-form.service';
import { EmailDraft } from '../shared/interfaces/email-draft';
import { AuthService } from '../shared/services/auth.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <mat-toolbar>
      <span>EmailGen</span>
      @if (!authService.linked()) {
      <button (click)="authService.loginWithGoogle()" mat-raised-button>
        mit Google einloggen
      </button>
      } @else {
      <p>eingeloggt als {{ authService.email() }}</p>
      <button mat-raised-button (click)="disconnect()">trennen</button>
      }
    </mat-toolbar>
    <mat-card class="example-card" appearance="outlined">
      <app-form
        [emails]="reactiveKeywords()"
        [CCs]="reactiveKeywordsCC()"
        (removeReactiveKeyword)="removeReactiveKeyword($event)"
        (addReactiveKeyword)="addReactiveKeyword($event)"
        (addReactiveKeywordCC)="addReactiveKeywordCC($event)"
        (removeReactiveKeywordCC)="removeReactiveKeywordCC($event)"
        (formSubmitted)="getFormValues($event)"
        [emailDraft]="emailDraft()"
        [generated]="generated()"
        [firstGeneration]="mailService.firstGeneration()"
        [authService]="authService"
        ngSkipHydration
      ></app-form>
    </mat-card>
  `,
  imports: [FormComponent, MatCardModule, MatToolbarModule, MatButtonModule],
  styles: [
    `
      mat-toolbar {
        position: sticky;
        top: 0;
        background-color: #31363fda;
        display: flex;
        justify-content: space-around;
        z-index: 100;
      }

      mat-toolbar > span {
        color: white;
      }

      mat-toolbar > p {
        color: white;
      }

      mat-card {
        margin: auto;
        width: 70vw;
        height: max-content;
        margin-top: 5vh;
        padding: 2rem;
        background-color: #31363fda;
      }

      @media screen and (max-width: 992px) {
        mat-card {
          margin: auto;
          width: 70vw;
          height: max-content;
          margin-top: 5vh;
          padding: 2rem;
          background-color: #31363f;
        }
      }
    `,
  ],
})
export default class HomeComponent {
  reactiveKeywords = signal<string[]>([]);
  reactiveKeywordsCC = signal<string[]>([]);

  authService = inject(AuthService);
  mailService = inject(MailFormService);
  announcer = inject(LiveAnnouncer);

  emailDraft = signal<EmailDraft | null>(null);
  generated = signal<boolean>(false);

  senden() {
    console.log('senden clicked');
  }

  ngOnInit() {
    this.authService.refreshStatus();
  }

  disconnect() {
    this.authService
      .disconnect()
      .subscribe(() => this.authService.refreshStatus());
  }

  getFormValues(form: any) {
    this.generated.set(true);
    let mailForm: MailForm = {
      recieverName: form.recieverName,
      to: this.reactiveKeywords(),
      cc: this.reactiveKeywordsCC(),
      subject: form.subject,
      context: form.context,
      relationship: form.relationship,
      tone: form.tone,
      language: form.language,
      length: form.length,
      goal: form.goal,
      deadline: form.deadline,
      predefinedSalutation: form.predefinedSalutation,
      referenceToAppendices: form.referenceToAppendices,
      sensitivity: form.sensitivity,
    };
    console.log(mailForm);

    this.mailService.generateDraft(mailForm).subscribe({
      next: (draft) => {
        this.emailDraft.set(draft);
        this.generated.set(false);
      },
      error: (error) => {
        console.error('Error generating email draft:', error);
      },
    });
  }

  removeReactiveKeyword(keyword: string) {
    this.reactiveKeywords.update((keywords) => {
      const index = keywords.indexOf(keyword);
      if (index < 0) {
        return keywords;
      }

      keywords.splice(index, 1);
      this.announcer.announce(`removed ${keyword} from reactive form`);
      return [...keywords];
    });
  }

  addReactiveKeyword(value: string): void {
    if (value) {
      this.reactiveKeywords.update((keywords) => [...keywords, value]);
      this.announcer.announce(`added ${value} to reactive form`);
    }
    console.log(this.reactiveKeywords());
  }

  removeReactiveKeywordCC(keyword: string) {
    this.reactiveKeywordsCC.update((keywords) => {
      const index = keywords.indexOf(keyword);
      if (index < 0) {
        return keywords;
      }

      keywords.splice(index, 1);
      this.announcer.announce(`removed ${keyword} from reactive form`);
      return [...keywords];
    });
  }

  addReactiveKeywordCC(value: string): void {
    if (value) {
      this.reactiveKeywordsCC.update((keywords) => [...keywords, value]);
      this.announcer.announce(`added ${value} to reactive form`);
    }
  }
}
