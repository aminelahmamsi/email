import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmailService } from '../../services/emailservice.service';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-email-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-viewer.component.html',
  styleUrls: ['./email-viewer.component.css']
})
export class EmailViewerComponent {
  email: any;

  constructor(private route: ActivatedRoute, private emailService: EmailService, private location: Location) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.email = this.emailService.getEmailById(id);
  }
  goBack() {
    this.location.back();
  }
}