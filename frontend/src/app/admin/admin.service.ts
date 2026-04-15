import { HttpClient } from '@angular/common/http';
import {
  ApplicationRef,
  Injectable,
  ɵgetUnknownElementStrictMode,
} from '@angular/core';
import { MultipleUsers } from './admin.models';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiResponse } from '../core/shared/global.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  baseUrl: string = '/api';

  allUsers = new BehaviorSubject<MultipleUsers | null>(null);

  constructor(private httpClient: HttpClient) {
    this.getUsers().subscribe();
  }

  /**
   * Get all users
   * @returns
   */
  getUsers(): Observable<MultipleUsers> {
    return this.httpClient
      .get<MultipleUsers>(`${this.baseUrl}/admin/get-user`)
      .pipe(
        tap((res) => {
          this.allUsers.next(res);
        }),
      );
  }

  /**
   * Lock a user account and revoke session
   * @param userId
   * @returns
   */
  lockUser(userId: number) {
    return this.httpClient.post<ApiResponse>(
      `${this.baseUrl}/admin/lock/${userId}`,
      {},
    );
  }

  /**
   * Unlock a user account
   * @param userId
   * @returns
   */
  unLock(userId: number) {
    return this.httpClient.post<ApiResponse>(
      `${this.baseUrl}/admin/unlock/${userId}`,
      {},
    );
  }

  // Product CRUD operations

  editProduct(){
    return 
  }
}
