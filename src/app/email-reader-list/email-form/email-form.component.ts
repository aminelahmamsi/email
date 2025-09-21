import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Email } from '../email.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/directives/highlight.directive';

@Component({
  selector: 'app-email-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HighlightDirective
  ],
  templateUrl: './email-form.component.html',
  styleUrls: ['./email-form.component.css']
})

export class EmailFormComponent {

  @ViewChild('emailForm') emailForm!: NgForm;

  email: Email = {
    from: '',
    to: '',
    subject: '',
    body: null
  };

  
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