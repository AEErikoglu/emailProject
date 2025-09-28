export interface MailForm {
  recieverName: string;
  to: string[];
  cc: string[];
  subject: string;
  context: string;
  relationship: string;
  tone: string;
  language: string;
  length: string;
  goal: string;
  deadline?: string;
  predefinedSalutation?: string;
  referenceToAppendices?: string;
  sensitivity?: string;
  signatur?: string;
}
