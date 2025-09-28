import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTabsModule } from '@angular/material/tabs';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import {
  MatChipInput,
  MatChipInputEvent,
  MatChipsModule,
} from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmailDraft } from '../../shared/interfaces/email-draft';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../shared/services/auth.service';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    MatSelectModule,
    MatInputModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    MatButtonModule,
    MatSlideToggleModule,
    MatChipsModule,
    MatIconModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule,
  ],
  template: ` <form
    [formGroup]="mailForm"
    class="form"
    (submit)="$event.preventDefault(); submitForm(mailForm.value)"
  >
    <mat-tab-group>
      <mat-tab label="Basis Optionen">
        <div class="basic-options">
          <mat-form-field class="full-width top">
            <mat-label>Empfängername</mat-label>
            <input
              formControlName="recieverName"
              placeholder="Herr.Mustermann"
              required
              matInput
            />
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>An (E-Mail-Adresse)</mat-label>
            <mat-chip-grid
              #reactiveChipGrid
              aria-label="Enter reactive form keywords"
            >
              @for (keyword of emails(); track keyword) {
              <mat-chip-row (removed)="removeReactiveKeyword.emit(keyword)">
                {{ keyword }}
                <button
                  matChipRemove
                  [attr.aria-label]="'remove reactive form' + keyword"
                >
                  <mat-icon>cancel</mat-icon>
                </button>
              </mat-chip-row>
              }
            </mat-chip-grid>
            <input
              placeholder="press enter or + to add email..."
              [matChipInputFor]="reactiveChipGrid"
              (matChipInputTokenEnd)="onAddReactiveKeyword($event)"
              #emailChipInput="matChipInput"
            />
            <button
              mat-icon-button
              matSuffix
              type="button"
              aria-label="E-Mail-Adresse hinzufügen"
              (click)="onAddReactiveKeywordFromButton(emailChipInput)"
            >
              <mat-icon>add</mat-icon>
            </button>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>CC (E-Mail-Adresse)</mat-label>
            <mat-chip-grid
              #reactiveChipGridCC
              aria-label="Enter reactive form keywords"
            >
              @for (keyword of CCs(); track keyword) {
              <mat-chip-row (removed)="removeReactiveKeywordCC.emit(keyword)">
                {{ keyword }}
                <button
                  matChipRemove
                  [attr.aria-label]="'remove reactive form' + keyword"
                >
                  <mat-icon>cancel</mat-icon>
                </button>
              </mat-chip-row>
              }
            </mat-chip-grid>
            <input
              placeholder="Press enter or + to add CC..."
              [matChipInputFor]="reactiveChipGridCC"
              (matChipInputTokenEnd)="onAddReactiveKeywordCC($event)"
              #ccChipInput="matChipInput"
            />
            <button
              mat-icon-button
              matSuffix
              type="button"
              aria-label="CC-Adresse hinzufuegen"
              (click)="onAddReactiveKeywordCCFromButton(ccChipInput)"
            >
              <mat-icon>add</mat-icon>
            </button>
          </mat-form-field>
          <div class="toggle-row">
            <mat-slide-toggle
              #subjectToggle
              (change)="onSubjectToggle($event.checked)"
            >
              Ich möchte den Betreff von KI generieren lassen
            </mat-slide-toggle>
          </div>
          <mat-form-field class="full-width">
            <mat-label>Betreff</mat-label>
            <input
              formControlName="subject"
              [disabled]="subjectToggle.checked"
              matInput
            />
          </mat-form-field>

          <mat-form-field class="full-width">
            <mat-label>Kontext</mat-label>
            <textarea
              formControlName="context"
              [rows]="5"
              required
              matInput
            ></textarea>
          </mat-form-field>
        </div>
      </mat-tab>
      <mat-tab label="Stile/Ton">
        <div class="stile-options">
          <mat-form-field class="full-width top">
            <mat-label>Beziehung zum Empfänger</mat-label>
            <mat-select formControlName="relationship">
              <mat-option value="one">Lehrkraft</mat-option>
              <mat-option value="two">Vorgesetzte:r</mat-option>
              <mat-option value="one">Kund:in</mat-option>
              <mat-option value="two">Behörde</mat-option>
              <mat-option value="one">Freund</mat-option>
              <mat-option value="two">Bekannte</mat-option>
              <mat-option value="two">Allgemein</mat-option>
            </mat-select>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Ton</mat-label>
            <mat-select formControlName="tone">
              <mat-option value="one">sehr sachlich, distanziert</mat-option>
              <mat-option value="two">freundlich-professionell</mat-option>
              <mat-option value="one">neutral</mat-option>
              <mat-option value="two">höflich-distanzierend</mat-option>
              <mat-option value="one">bestimmt / nachdrücklich</mat-option>
              <mat-option value="two">empathisch / verständnisvoll</mat-option>
              <mat-option value="one">dankbar / wertschätzend</mat-option>
              <mat-option value="two">informell-freundlich</mat-option>
            </mat-select>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Sprache</mat-label>
            <mat-select formControlName="language">
              @for(i of languages(); track i) {
              <mat-option [value]="i">{{ i }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Länge</mat-label>
            <mat-select formControlName="length">
              <mat-option value="one">Kurz</mat-option>
              <mat-option value="two">Mittel</mat-option>
              <mat-option value="two">Lang</mat-option>
            </mat-select>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Ziel</mat-label>
            <mat-select formControlName="goal">
              <mat-option value="one">Rückmeldung erbeten</mat-option>
              <mat-option value="two">Bestätigung</mat-option>
              <mat-option value="one">Information</mat-option>
              <mat-option value="two">Antrag</mat-option>
              <mat-option value="one">Beschwerde</mat-option>
              <mat-option value="two">Bitte um Termin</mat-option>
            </mat-select>
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Frist (optional)</mat-label>
            <input
              formControlName="deadline"
              matInput
              [matDatepicker]="picker"
              placeholder="TT.MM.JJJJ"
            />
            <mat-datepicker-toggle
              matSuffix
              [for]="picker"
            ></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </mat-form-field>
        </div>
      </mat-tab>
      <mat-tab label="Weitere Optionen">
        <div class="advance-options">
          <mat-form-field class="full-width top">
            <mat-label>Anrede-Vorgabe</mat-label>
            <input formControlName="predefinedSalutation" matInput />
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Hinweis auf Anhänge</mat-label>
            <input formControlName="referenceToAppendices" matInput />
          </mat-form-field>
          <mat-form-field class="full-width">
            <mat-label>Sensitivität</mat-label>
            <mat-select formControlName="sensitivity">
              <mat-option value="one">Normal</mat-option>
              <mat-option value="one">Intern</mat-option>
              <mat-option value="two">Vertraulich</mat-option>
              <mat-option value="two">Streng vertraulich</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </mat-tab>
    </mat-tab-group>
    <div class="mail-container">
      <mat-form-field class="full-width">
        <mat-label>From</mat-label>
        <input [value]="authService().email()" disabled matInput />
      </mat-form-field>

      @if (!generated() && firstGeneration()) {
      <mat-form-field class="full-width">
        <mat-label>Betreff</mat-label>
        <input matInput [value]="emailDraft()?.subject" />
      </mat-form-field>

      <mat-form-field class="full-width">
        <mat-label></mat-label>
        <textarea aria-describedby="email" [rows]="15" matInput>{{
          emailDraft()?.body
        }}</textarea>
      </mat-form-field>
      } @else if(firstGeneration() && generated()) {
      <div
        class="full-width"
        style="text-align: center; background-color: white; display: flex; justify-content: center; align-items: center;"
      >
        <p>Die E-Mail wird generiert. Bitte warten...</p>
        <mat-spinner></mat-spinner>
      </div>

      } @if(signaturAdded()) {
      <button
        type="button"
        (click)="signaturAdded.set(false)"
        class="delete-signatur"
      >
        X
      </button>
      <mat-form-field class="full-width">
        <mat-label>Signatur schreiben...</mat-label>
        <textarea
          formControlName="signatur"
          placeholder="Max Mustermann"
          [rows]="5"
          matInput
        ></textarea>
      </mat-form-field>
      } @else {
      <div class="add-signatur full-width" (click)="signaturAdded.set(true)">
        Signatur hinzufügen <br />
        +
      </div>
      }
      <div class="button-row">
        <button mat-raised-button>E-Mail generieren</button>
        @if (firstGeneration() && authService().linked()) {

        <button type="button" class="send-button" matButton="filled">
          senden
        </button>
        }
      </div>
    </div>
  </form>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }

      .form {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        justify-content: space-between;
        height: 100%;
        width: 100%;
      }

      .form > * {
        height: 100%;
        width: 45% !important;
      }

      .mail-container {
        width: 50% !important;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .add-signatur {
        height: 50px;
        border: 2px dashed #ccc;
        border-radius: 4px;
        color: #ccc;
        margin: 1rem 0;

        text-align: center;
      }
      .add-signatur:hover {
        height: 50px;
        border: 2px solid #ccc;
        background-color: #ccc;
        color: black;
        cursor: pointer;
        border-radius: 4px;
        margin: 1rem 0;
        text-align: center;
      }

      .button-row {
        display: flex;
        justify-content: flex-end;
        width: 90%;
        gap: 1rem;
      }

      .log-out-button {
        background-color: #f44336 !important;
        color: white;
      }

      .send-button {
        background-color: #4caf50 !important;
        color: white;
      }

      .delete-signatur {
        background-color: #f44336;
        color: white;
        align-self: flex-end;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        margin-bottom: 0.5rem;
        margin-right: 2.9rem;
      }

      .top {
        padding-top: 1.8rem !important;
      }

      .basic-options {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      .stile-options {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      .advance-options {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      .toggle-row {
        margin-bottom: 1rem;
      }

      .full-width {
        width: 90% !important;
      }

      .half-width {
        width: 40% !important;
      }

      @media screen and (max-width: 992px) {
        .form {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          width: 100%;
        }
        .form > * {
          height: 100%;
          width: 100% !important;
        }
      }
    `,
  ],
})
export class FormComponent {
  fb = inject(FormBuilder);
  authService = input.required<AuthService>();

  mailForm = this.fb.group({
    recieverName: [''],
    subject: [''],
    context: ['', Validators.required],
    relationship: ['', Validators.required],
    tone: ['', Validators.required],
    language: ['', Validators.required],
    length: ['', Validators.required],
    goal: ['', Validators.required],
    deadline: [''],
    predefinedSalutation: [''],
    referenceToAppendices: [''],
    sensitivity: [''],
    signatur: [''],
  });

  emails = input<string[]>([]);
  CCs = input<string[]>([]);
  generated = input<boolean>(false);
  firstGeneration = input<boolean>(false);
  removeReactiveKeyword = output<string>();
  addReactiveKeyword = output<string>();
  senden = output();

  emailDraft = input<EmailDraft | null>();

  formSubmitted = output<any>();

  submitForm(form: any) {
    if (this.mailForm.valid) {
      this.formSubmitted.emit(form);
    }
  }

  removeReactiveKeywordCC = output<string>();
  addReactiveKeywordCC = output<string>();

  signaturAdded = signal(false);
  generatedText = input<string>('');

  onAddReactiveKeyword(event: MatChipInputEvent) {
    const value = (event.value || '').trim();
    if (value) {
      this.addReactiveKeyword.emit(value);
    }
    if (event.chipInput) {
      event.chipInput.clear();
    }
  }

  onAddReactiveKeywordFromButton(chipInput: MatChipInput) {
    const inputElement = chipInput.inputElement as HTMLInputElement;
    const value = (inputElement?.value || '').trim();
    if (value) {
      this.addReactiveKeyword.emit(value);
    }
    chipInput.clear();
  }

  onAddReactiveKeywordCC(event: MatChipInputEvent) {
    const value = (event.value || '').trim();
    if (value) {
      this.addReactiveKeywordCC.emit(value);
    }
    if (event.chipInput) {
      event.chipInput.clear();
    }
  }

  onAddReactiveKeywordCCFromButton(chipInput: MatChipInput) {
    const inputElement = chipInput.inputElement as HTMLInputElement;
    const value = (inputElement?.value || '').trim();
    if (value) {
      this.addReactiveKeywordCC.emit(value);
    }
    chipInput.clear();
  }

  onSubjectToggle(isChecked: boolean) {
    const subjectControl = this.mailForm.get('subject');
    if (!subjectControl) {
      return;
    }
    if (isChecked) {
      subjectControl.disable({ emitEvent: false });
    } else {
      subjectControl.enable({ emitEvent: false });
    }
  }
  languages = signal<string[]>([
    'Afrikaans',
    'العربية', // Arabic
    'Azərbaycan dili', // Azerbaijani
    'Български', // Bulgarian
    'বাংলা', // Bengali
    'Català', // Catalan
    'Čeština', // Czech
    'Dansk', // Danish
    'Deutsch', // German
    'Ελληνικά', // Greek
    'English', // English
    'Español', // Spanish
    'Eesti', // Estonian
    'فارسی', // Persian (Farsi)
    'Suomi', // Finnish
    'Français', // French
    'עברית', // Hebrew
    'हिन्दी', // Hindi
    'Hrvatski', // Croatian
    'Magyar', // Hungarian
    'Հայերեն', // Armenian
    'Bahasa Indonesia', // Indonesian
    'Italiano', // Italian
    '日本語', // Japanese
    'ქართული', // Georgian
    '한국어', // Korean
    'Lietuvių', // Lithuanian
    'Latviešu', // Latvian
    'Македонски', // Macedonian
    'Монгол', // Mongolian
    'Nederlands', // Dutch
    'Norsk', // Norwegian
    'Polski', // Polish
    'Português', // Portuguese
    'Română', // Romanian
    'Русский', // Russian
    'Slovenčina', // Slovak
    'Slovenščina', // Slovene
    'Shqip', // Albanian
    'Српски', // Serbian
    'Svenska', // Swedish
    'Kiswahili', // Swahili
    'தமிழ்', // Tamil
    'ไทย', // Thai
    'Türkçe', // Turkish
    'Українська', // Ukrainian
    'اردو', // Urdu
    'Tiếng Việt', // Vietnamese
    '中文', // Chinese
  ]);
}
