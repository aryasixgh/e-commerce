import { Component } from '@angular/core';
import { AdminService } from '../../admin.service';
import { AsyncPipe } from '@angular/common';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-dashboard',
  imports: [AsyncPipe, UserCardComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css',
})
export class UserDashboardComponent {
  lockButton: boolean = true;

  constructor(public adminService: AdminService) {}
}
