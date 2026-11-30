const router = require('express').Router();
const { celebrate } = require('celebrate');
const auth = require('../middleware/auth');
const { createMovementValidation } = require('../validations/movementValidation');
const { createMovement, getMovements, deleteMovement } = require('../controllers/movementController');

// Todas las rutas de movimientos están protegidas
router.post('/', auth, celebrate(createMovementValidation), createMovement);
router.get('/', auth, getMovements);
router.delete('/:id', auth, deleteMovement);

module.exports = router;
