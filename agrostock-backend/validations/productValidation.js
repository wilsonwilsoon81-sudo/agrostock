const { Joi, Segments } = require('celebrate');

const createProductValidation = {
  [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(2).required().messages({ 'any.required': 'El nombre es obligatorio' }),
    category: Joi.string().required().messages({ 'any.required': 'La categoría es obligatoria' }),
    stock: Joi.number().min(0).default(0),
    price: Joi.number().min(0).required().messages({ 'any.required': 'El precio es obligatorio' }),
  }),
};

const updateProductValidation = {
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().hex().length(24).required(),
  }),
  [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(2).optional(),
    category: Joi.string().optional(),
    stock: Joi.number().min(0).optional(),
    price: Joi.number().min(0).optional(),
  }).min(1), // Al menos un campo debe enviarse
};

module.exports = { createProductValidation, updateProductValidation };
