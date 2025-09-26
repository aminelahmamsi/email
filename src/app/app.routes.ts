import { Routes } from '@angular/router';
import { EmailFormComponent } from './email-reader-list/email-form/email-form.component';
import { EmailsListComponent } from './email-reader-list/emails-list/emails-list.component';
import { EmailForm2Component } from './email-reader-list/email-form2/email-form2.component';
import { EmailViewerComponent } from './email-reader-list/email-viewer/email-viewer.component';

export const routes: Routes = [
    { path: '', component: EmailsListComponent }, // page d'accueil
    { path: 'form', component: EmailForm2Component },
    { path: 'emails/view/:id', component: EmailViewerComponent },
];