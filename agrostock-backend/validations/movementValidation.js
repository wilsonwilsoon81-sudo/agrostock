const { Joi, Segments } = require('celebrate');

const createMovementValidation = {
  [Segments.BODY]: Joi.object().keys({
    product: Joi.string().hex().length(24).required().messages({
      'any.required': 'El ID del producto es obligatorio',
      'string.hex': 'El ID del producto debe ser un ObjectId válido',
    }),
    type: Joi.string().valid('entrada', 'salida').required().messages({
      'any.only': 'El tipo debe ser "entrada" o "salida"',
      'any.required': 'El tipo de movimiento es obligatorio',
    }),
    quantity: Joi.number().integer().min(1).required().messages({
      'number.min': 'La cantidad debe ser al menos 1',
      'any.required': 'La cantidad es obligatoria',
    }),
    notes: Joi.string().allow('').optional(),
  }),
};

module.exports = { createMovementValidation };
