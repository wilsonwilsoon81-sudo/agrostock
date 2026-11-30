const router = require('express').Router();
const { celebrate } = require('celebrate');
const auth = require('../middleware/auth');
const { createProductValidation, updateProductValidation } = require('../validations/productValidation');
const { createProduct, getProducts, updateProduct, deleteProduct } = require('../controllers/productController');

// Todas las rutas de productos están protegidas por el middleware 'auth'
router.post('/', auth, celebrate(createProductValidation), createProduct);
router.get('/', auth, getProducts);
router.put('/:id', auth, celebrate(updateProductValidation), updateProduct);
router.delete('/:id', auth, deleteProduct);

module.exports = router;
