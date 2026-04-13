import { User } from '../core/shared/global.model';
/**
 * Request bodies
 */

export interface Login {
  email: string;
  password: string;
}

export interface Register {
  name: string;
  email: string;
  password: string;
}

export interface ResetPassword {
  otp: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/**
 * Response bodies
 */

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  data: {
    otp: string;
  };
}
