import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { EmailFormComponent } from './email-reader-list/email-form/email-form.component'; 
import { EmailFormServiceComponent } from './email-reader-list/email-with-service/email-with-service.component';
import { EmailsListComponent } from './email-reader-list/emails-list/emails-list.component';
import { EmailForm2Component } from './email-reader-list/email-form2/email-form2.component';  
import { EmailViewerComponent } from './email-reader-list/email-viewer/email-viewer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    EmailFormComponent ,
    RouterOutlet,
    EmailForm2Component,
    EmailFormServiceComponent,
    EmailsListComponent,
    EmailViewerComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'email';
}