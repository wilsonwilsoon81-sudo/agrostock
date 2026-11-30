const Movement = require('../models/Movement');
const Product = require('../models/Product');

// Crear movimiento (con actualización automática de stock)
const createMovement = async (req, res) => {
  try {
    const { product: productId, type, quantity, notes } = req.body;
    const userId = req.user._id;

    // 1. Buscar el producto y verificar que pertenezca al usuario
    const product = await Product.findOne({ _id: productId, owner: userId });
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado o no autorizado' });
    }

    // 2. Calcular el nuevo stock
    let newStock = product.stock;
    if (type === 'entrada') {
      newStock += quantity;
    } else if (type === 'salida') {
      // ¡Regla de oro! No permitir stock negativo
      if (product.stock < quantity) {
        return res.status(400).json({ 
          message: `Stock insuficiente. Disponible: ${product.stock}, Solicitado: ${quantity}` 
        });
      }
      newStock -= quantity;
    }

    // 3. Crear el registro del movimiento
    const movement = await Movement.create({
      product: productId,
      type,
      quantity,
      notes,
      owner: userId,
    });

    // 4. Actualizar el stock del producto
    product.stock = newStock;
    await product.save();

    // 5. Responder con el movimiento y el nuevo stock
    res.status(201).json({
      message: 'Movimiento registrado exitosamente',
      movement,
      updatedProduct: {
        _id: product._id,
        name: product.name,
        stock: product.stock,
      },
    });
  } catch (error) {
    console.error('Error al crear movimiento:', error);
    res.status(500).json({ message: 'Error al registrar el movimiento' });
  }
};

// Obtener todos los movimientos del usuario (con info del producto)
const getMovements = async (req, res) => {
  try {
    const movements = await Movement.find({ owner: req.user._id })
      .populate('product', 'name category') // Trae el nombre y categoría del producto
      .sort({ createdAt: -1 }); // Los más recientes primero
    
    res.json(movements);
  } catch (error) {
    console.error('Error al obtener movimientos:', error);
    res.status(500).json({ message: 'Error al obtener los movimientos' });
  }
};

// Eliminar un movimiento (opcional, por si se equivoca el usuario)
const deleteMovement = async (req, res) => {
  try {
    const { id } = req.params;

    const movement = await Movement.findOneAndDelete({ _id: id, owner: req.user._id });

    if (!movement) {
      return res.status(404).json({ message: 'Movimiento no encontrado o no autorizado' });
    }

    // IMPORTANTE: Si eliminamos un movimiento, debemos revertir el stock
    const product = await Product.findById(movement.product);
    if (product) {
      if (movement.type === 'entrada') {
        product.stock -= movement.quantity; // Revertir la entrada
      } else {
        product.stock += movement.quantity; // Revertir la salida
      }
      await product.save();
    }

    res.json({ message: 'Movimiento eliminado y stock revertido exitosamente' });
  } catch (error) {
    console.error('Error al eliminar movimiento:', error);
    res.status(500).json({ message: 'Error al eliminar el movimiento' });
  }
};

module.exports = { createMovement, getMovements, deleteMovement };
