import Joi from 'joi'

const email = Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(254).required()
export const credentials = Joi.object({
  email, password: Joi.string().min(10).max(72, 'utf8').required()
}).required()
export const second = Joi.object({
  challenge: Joi.string().max(1024).required(), code: Joi.string().pattern(/^\d{6}$/).required()
}).required()
