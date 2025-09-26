import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // Import du Router
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Email } from '../email.model'; // Assurez-vous que le chemin est correct
import { EmailService } from '../../services/emailservice.service'; // Assurez-vous que le chemin est correct
import { WithBodyFilterPipe } from '../../pipes/body.pipe';
import { Ng2SearchPipe } from '../../pipes/bytext.pipe';

@Component({
  selector: 'app-emails-list',
  standalone: true,
  imports: [CommonModule, RouterModule,  WithBodyFilterPipe ,Ng2SearchPipe, FormsModule],
  templateUrl: './emails-list.component.html',
  styleUrls: ['./emails-list.component.css']
})
export class EmailsListComponent implements OnInit {

  sentEmails: Email[] = [];
  withbody: boolean = false;
  term: string = '';


  constructor(
    private router: Router,
    private emailService: EmailService
  ) {}

  ngOnInit(): void {
    
    this.loadEmails();
  }

  loadEmails(): void {
    this.sentEmails = this.emailService.getEmails();
  }


  goToNewMail(): void {
    this.router.navigate(['/form']); 
  }


  deleteemail(emailId: number): void {
    console.log(`Suppression de l'email avec l'ID: ${emailId}`);
    this.emailService.deleteEmailById(emailId); 
    this.loadEmails(); 
  }

  readEmail(id: number): void {
    this.router.navigate(['/emails/view', id]);
  }
}