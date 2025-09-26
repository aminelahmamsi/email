import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Email } from '../email.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { WithBodyFilterPipe } from '../../pipes/body.pipe';
import { Ng2SearchPipe } from '../../pipes/bytext.pipe';
import { EmailService } from '../../services/emailservice.service'; 

@Component({
  selector: 'app-email-form-service',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HighlightDirective,
    WithBodyFilterPipe,
    Ng2SearchPipe
  ],
  templateUrl: './email-with-service.component.html',
  styleUrls: ['./email-with-service.component.css']
})

export class EmailFormServiceComponent implements OnInit {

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

 
  constructor(private emailService: EmailService) {}

 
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
}