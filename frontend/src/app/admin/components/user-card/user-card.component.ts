import { Component, Input } from '@angular/core';
import { User } from '../../../core/shared/global.model';
import { AdminService } from '../../admin.service';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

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
    Swal.fire({
      title: 'Confirm Action',
      icon: 'warning',
      text: 'Lock user?',
      showCancelButton: true,
      confirmButtonText: 'Lock',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.adminService.lockUser(userId).subscribe({
          next: (res) => {
            Swal.fire({
              title: 'Success',
              text: res.message,
              icon: 'success',
            });
            // Populate the behaviour subject again so status of buttons can chagne
            this.adminService.getUsers().subscribe();
          },
          error: (err) => {
            Swal.fire({
              title: 'Warning',
              text: 'Cannot lock admin',
              icon: 'error',
            });
            console.error(err.error.message);
          },
        });
      }
    });
  }

  onUnlock(userId: number) {
    Swal.fire({
      title: 'Confirm Action',
      icon: 'warning',
      text: 'Unlock user?',
      showCancelButton: true,
      confirmButtonText: 'Lock',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.adminService.unLock(userId).subscribe({
          next: (res) => {
            Swal.fire({
              title: 'Success',
              text: res.message,
              icon: 'success',
            });
            // Populate the behaviour subject again so status of buttons can chagne
            this.adminService.getUsers().subscribe();
          },
          error: (err) => {
            console.error(err.error.message);
          },
        });
      }
    });
  }
}
