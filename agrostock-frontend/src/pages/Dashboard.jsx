import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import MovementModal from '../components/MovementModal';
import { productService } from '../services/products';
import { movementService } from '../services/movements';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productModal, setProductModal] = useState({ open: false, product: null });
  const [movementModal, setMovementModal] = useState({ open: false, product: null });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsData, movementsData] = await Promise.all([
        productService.getAll(),
        movementService.getAll(),
      ]);
      setProducts(productsData);
      setMovements(movementsData);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      await productService.create(productData);
      await loadData();
    } catch (error) {
      alert('Error al crear producto');
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await productService.update(productModal.product._id, productData);
      await loadData();
    } catch (error) {
      alert('Error al actualizar producto');
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;
    try {
      await productService.delete(product._id);
      await loadData();
    } catch (error) {
      alert('Error al eliminar producto');
    }
  };

  const handleMovement = async (movementData) => {
    try {
      await movementService.create(movementData);
      await loadData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error al registrar movimiento');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Productos</h1>
            <p className="text-gray-600 mt-1">
              Gestiona tu inventario agrícola
            </p>
          </div>
          <button
            onClick={() => setProductModal({ open: true, product: null })}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
          >
            <span className="text-xl">+</span>
            <span>Nuevo Producto</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600">Total Productos</div>
            <div className="text-3xl font-bold text-green-600 mt-2">
              {products.length}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600">Valor Total</div>
            <div className="text-3xl font-bold text-blue-600 mt-2">
              ${products.reduce((sum, p) => sum + (p.price * p.stock), 0).toFixed(2)}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-sm text-gray-600">Movimientos</div>
            <div className="text-3xl font-bold text-purple-600 mt-2">
              {movements.length}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Cargando productos...</div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No tienes productos aún
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza agregando tu primer producto agrícola
            </p>
            <button
              onClick={() => setProductModal({ open: true, product: null })}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              + Agregar Primer Producto
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onEdit={(p) => setProductModal({ open: true, product: p })}
                onDelete={handleDeleteProduct}
                onMovement={(p) => setMovementModal({ open: true, product: p })}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modales */}
      <ProductModal
        isOpen={productModal.open}
        onClose={() => setProductModal({ open: false, product: null })}
        onSubmit={productModal.product ? handleUpdateProduct : handleCreateProduct}
        product={productModal.product}
      />

      <MovementModal
        isOpen={movementModal.open}
        onClose={() => setMovementModal({ open: false, product: null })}
        onSubmit={handleMovement}
        product={movementModal.product}
      />
    </div>
  );
};

export default Dashboard;
