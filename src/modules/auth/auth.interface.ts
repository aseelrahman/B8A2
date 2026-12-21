export interface TUser {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface TLoginUser {
  email: string;
  password: string;
}
