import { HttpClient } from '@angular/common/http';
import { APP_ID, Injectable, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import {
  ForgotPasswordResponse,
  Login,
  LoginResponse,
  Register,
  ResetPassword,
} from './auth.model';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiResponse, User } from '../core/shared/global.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = '/api';

  currentUser: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(
    null,
  );
  currentUser$: Observable<User | null> = this.currentUser.asObservable();

  emailToReset: string = '';

  constructor(
    private httpClient: HttpClient,
    private router: Router,
  ) {
    this.refreshUser();
  }

  // Helper Functions

  /**
   * Function to store User in currentUser, only subscribes to getUser()
   */
  refreshUser() {
    this.getUser().subscribe({
      next: (res) => {
        console.log('User data from AuthService constructor: ', res);
        this.currentUser.next(res.user);
      },
      error: (err) => {
        this.currentUser.next(null);
      },
    });
  }

  /**
   * Function to  store User in currentUser for page refreshes
   * @returns {Observable<{user: User, success: boolean}>}
   */
  getUser(): Observable<{ user: User; success: boolean }> {
    return this.httpClient.get<{ user: User; success: boolean }>(
      `${this.baseUrl}/auth/get-user`,
    );
  }

  /**
   * Function to check if a user is logged in or not, by checking currentUser value
   * @returns
   */
  isUserLoggedIn() {
    // console.log('Is user loggesd in: ', this.currentUser.value);
    return this.currentUser.value !== null;
  }

  // Proper functions

  /**
   * Function to register user
   * @param registerBody
   * @returns {Observable<Omit<ApiResponse, 'data'>>}
   */
  register(registerBody: Register): Observable<Omit<ApiResponse, 'data'>> {
    return this.httpClient.post<Omit<ApiResponse, 'data'>>(
      `${this.baseUrl}/auth/register`,
      registerBody,
    );
  }

  /**
   * Function to log the user in, and store User in currentUser
   * @param loginBody
   * @returns {Observanle<LoginResponse>}
   */
  login(loginBody: Login): Observable<LoginResponse> {
    // console.log(loginBody);
    return this.httpClient
      .post<LoginResponse>(`${this.baseUrl}/auth/login`, loginBody)
      .pipe(
        tap((res) => {
          if (res.success) {
            this.currentUser.next(res.data.user);
          }
        }),
      );
  }

  /**
   * Function to log user out, will set currentUser to null
   */
  logout() {
    return this.httpClient
      .post<{
        success: boolean;
        message: string;
      }>(`${this.baseUrl}/auth/logout`, {})
      .pipe(
        tap((res) => {
          if (res.success) {
            this.currentUser.next(null);
            this.router.navigate(['']);
          }
        }),
      );
  }

  /**
   * Function to Send OTP for a forgotten password
   * @param email
   * @returns { Observable<ForgotPasswordResponse>}
   */
  forgotPassword(email: string): Observable<ForgotPasswordResponse> {
    return this.httpClient.post<ForgotPasswordResponse>(
      `${this.baseUrl}/auth/forgot-password`,
      { email },
    );
  }

  /**
   * Function to reset password after entering OTP and 2 passwords
   * @param resetBody
   * @returns
   */
  resetPassword(resetBody: ResetPassword): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/auth/reset-password`,
      resetBody,
    );
  }
}
