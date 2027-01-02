export interface EnvironmentInterface {
  PORT: number;
  FullBack_lang: string;
  DATABASE_URL: string;
  Jwt_secret: string;
  Access_token_expiration: string;
  Refresh_token_expiration: string;
  systemAdmin: ISystemAdmin;
  awsS3Config: IAwsS3Config;
}
export interface ISystemAdmin {
  name: string;
  email: string;
  password: string;
}
export interface IAwsS3Config {
  AWS_ACCESS_KEY_ID: string;
  AWS_SECRET_ACCESS_KEY: string;
  AWS_REGION: string;
  S3_BUCKET_NAME: string;
  MINIO_S3_ENDPOINT: string;
}
