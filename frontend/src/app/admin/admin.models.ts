import { User } from '../core/shared/global.model';

export interface MultipleUsers {
  success: boolean;
  message: string;
  data: {
    userCount: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    users: User[];
  };
}
