import Joi from 'joi';
export const envSchemaValidation = Joi.object({
  NODE_ENV: Joi.string().required(),
  PORT: Joi.number().integer().default(3000),
});
