const ProductCard = ({ product, onEdit, onDelete, onMovement }) => {
  const stockColor = product.stock === 0 
    ? 'text-red-600' 
    : product.stock < 10 
    ? 'text-amber-600' 
    : 'text-green-600';

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{product.category}</p>
        </div>
        <div className={`text-2xl font-bold ${stockColor}`}>
          {product.stock}
        </div>
      </div>

      <div className="text-gray-700 mb-4">
        <span className="text-sm text-gray-500">Precio:</span>
        <span className="text-lg font-semibold ml-2">
          ${product.price?.toFixed(2)}
        </span>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onMovement(product)}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
        >
          📦 Movimiento
        </button>
        <button
          onClick={() => onEdit(product)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
        >
          ✏️ Editar
        </button>
        <button
          onClick={() => onDelete(product)}
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
