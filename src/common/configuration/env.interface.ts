export interface EnvironmentInterface {
  PORT: number;
  FullBack_lang: string;
  DATABASE_URL: string;
  Jwt_secret: string;
  Access_token_expiration: string;
  Refresh_token_expiration: string;
  systemAdmin: ISystemAdmin;
}
export interface ISystemAdmin {
  name: string;
  email: string;
  password: string;
}
