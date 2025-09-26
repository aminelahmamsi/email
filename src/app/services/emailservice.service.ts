import { Injectable } from '@angular/core';
import { Email } from '../email-reader-list/email.model'; 

@Injectable({
  providedIn: 'root'
})
export class EmailService {

  
  private emailList: Array<Email>;
  private nextId: number = 0;

  constructor() {
  
    this.emailList = [
      { id: 1, from: 'sender1@example.com', to: 'recipient1@example.com', subject: 'First mail ', body: 'This is the body of the first email.' },
      { id: 2, from: 'sender2@example.com', to: 'recipient2@example.com', subject: 'second mail', body: 'This is the body of the second email.' },
      { id: 3, from: 'sender3@example.com', to: 'recipient3@example.com', subject: 'third mail', body: null }
    ];
  
    this.nextId = this.emailList.length > 0 ? Math.max(...this.emailList.map(e => e.id)) + 1 : 1;
  }

 
  getEmails(): Array<Email> {
    return [...this.emailList];
  }

  getEmailById(id: number): Email | undefined {
    return this.emailList.find(email => email.id === id);
  }


  addEmail(email: Omit<Email, 'id'>): void {
    const newEmail: Email = {
      ...email,
      id: this.nextId++ 
    };
    this.emailList.push(newEmail);
  }

  
  deleteAllEmails(): void {
    this.emailList = [];
  }
  deleteEmailById(id: number): void {
    this.emailList = this.emailList.filter(email => email.id !== id);
  }
}