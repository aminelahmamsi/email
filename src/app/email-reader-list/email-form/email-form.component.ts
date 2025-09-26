import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Email } from '../email.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { WithBodyFilterPipe } from '../../pipes/body.pipe';
import { Ng2SearchPipe } from '../../pipes/bytext.pipe';

@Component({
  selector: 'app-email-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HighlightDirective,
    WithBodyFilterPipe,
    Ng2SearchPipe
  ],
  templateUrl: './email-form.component.html',
  styleUrls: ['./email-form.component.css']
})

export class EmailFormComponent {

  @ViewChild('emailForm') emailForm!: NgForm;

  email: Email = {
    id: 0,
    from: '',
    to: '',
    subject: '',
    body: null
  };
  withbody: boolean = false;
  term: string = '';

  
  sentEmails: Email[] = [];

  

  sendForm(): void {

    alert(`The email [${this.email.subject}] has been sent to [${this.email.to}]`);
    this.sentEmails.push({ ...this.email });
    this.emailForm.reset();
  }

  clear(): void {
    this.emailForm.reset();
  }
}