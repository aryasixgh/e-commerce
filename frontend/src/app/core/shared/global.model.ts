import { Data } from '@angular/router';

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
  isLocked: boolean;
}
