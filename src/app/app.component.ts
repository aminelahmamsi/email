import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmailFormComponent } from './email-reader-list/email-form/email-form.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [

    EmailFormComponent 
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'email-reader';
}