import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Email } from '../email.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { WithBodyFilterPipe } from '../../pipes/body.pipe';
import { Ng2SearchPipe } from '../../pipes/bytext.pipe';
import { EmailService } from '../../services/emailservice.service'; 
import { Location } from '@angular/common';

@Component({
  selector: 'app-email-form2',
  imports: [
    CommonModule,
    FormsModule,
    HighlightDirective,
  
  ],
  templateUrl: './email-form2.component.html',
  styleUrl: './email-form2.component.css'
})
export class EmailForm2Component implements OnInit {
  @ViewChild('emailForm') emailForm!: NgForm;


  email: Omit<Email, 'id'> = {
    from: '',
    to: '',
    subject: '',
    body: null
  };


  sentEmails: Email[] = [];


  withbody: boolean = false;
  term: string = '';

 
  constructor(private emailService: EmailService, private location: Location) {}

 
  ngOnInit(): void {
    this.loadEmails();
  }

  loadEmails(): void {
    this.sentEmails = this.emailService.getEmails();
  }

  sendForm(): void {
    if (this.emailForm.invalid) {
      return;
    }

    alert(`The email [${this.email.subject}] has been sent to [${this.email.to}]`);
    
    
    this.emailService.addEmail(this.email);
    
  
    this.loadEmails();

    
    this.clear();
  }

  clear(): void {
  
    this.emailForm.reset();
    
  }
  goBack() {
    this.location.back();
  }

}
