// validations/authValidation.js
const { Joi, Segments } = require('celebrate');

const signupValidation = {
  [Segments.BODY]: Joi.object().keys({
    email: Joi.string().email().required().messages({
      'string.email': 'Debe ser un correo electrónico válido',
      'any.required': 'El correo es obligatorio',
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'La contraseña debe tener al menos 6 caracteres',
      'any.required': 'La contraseña es obligatoria',
    }),
    name: Joi.string().min(2).required().messages({
      'string.min': 'El nombre debe tener al menos 2 caracteres',
      'any.required': 'El nombre es obligatorio',
    }),
  }),
};

const signinValidation = {
  [Segments.BODY]: Joi.object().keys({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

module.exports = { signupValidation, signinValidation };
