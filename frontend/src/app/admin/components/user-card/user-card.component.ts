import { Component, Input } from '@angular/core';
import { User } from '../../../core/shared/global.model';
import { AdminService } from '../../admin.service';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-card',
  imports: [NgIf],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
})
export class UserCardComponent {
  @Input() user!: User;

  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  onLock(userId: number) {
    this.adminService.lockUser(userId).subscribe({
      next: (res) => {
        // Populate the behaviour subject again so status of buttons can chagne
        this.adminService.getUsers().subscribe();
      },
      error: (err) => {
        console.error(err.error.message);
      },
    });
  }

  onUnlock(userId: number) {
    this.adminService.unLock(userId).subscribe({
      next: (res) => {
        // Populate the behaviour subject again so status of buttons can chagne
        this.adminService.getUsers().subscribe();
      },
      error: (err) => {
        console.error(err.error.message);
      },
    });
  }
}
