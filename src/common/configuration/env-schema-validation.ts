import Joi from 'joi';
export const envSchemaValidation = Joi.object({
  NODE_ENV: Joi.string().required(),
  PORT: Joi.number().integer().default(3000),
  FullBack_lang: Joi.string().required().default('en'),
  DATABASE_URL: Joi.string().required(),
  Jwt_secret: Joi.string().required(),
  Access_token_expiration: Joi.string().required(),
  Refresh_token_expiration: Joi.string().required(),
  SYSTEM_ADMIN_NAME: Joi.string().required(),
  SYSTEM_ADMIN_EMAIL: Joi.string().required(),
  SYSTEM_ADMIN_PASSWORD: Joi.string().required(),
});
