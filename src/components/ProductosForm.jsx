import '../styles/ProductosForm.css';
import { useState } from 'react';

/* eslint-disable react/prop-types */


function ProductosForm({ onAgregar }) {

  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    if (!id || !nombre || !precio || !stock) return;

    const nuevoProducto = {
      id,
      nombre,
      precio,
      stock
    };

    onAgregar(nuevoProducto);

    // limpiar campos
    setId("");
    setNombre("");
    setPrecio("");
    setStock("");
  };

  return (
    <div className="card product-form-card p-4">
      <h5 className="form-header">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
        Agregar Nuevo Producto
      </h5>
      <form onSubmit={manejarSubmit}>
        <div className="mb-4 form-group">
          <label className="form-label">ID del Producto</label>
          <div className="position-relative">
            <svg className="input-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. PROD-001"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>
          <small className="form-text text-muted">Identificador del producto</small>
        </div>

        <div className="mb-4 form-group">
          <label className="form-label">Nombre del Producto</label>
          <div className="position-relative">
            <svg className="input-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 6h-4V3c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H3c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM11 3h2v3h-2V3zm9 16H4V8h4v1h2V8h4v1h2V8h4v11z" />
            </svg>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Laptop Gaming"
              value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            />
          </div>
        </div>

        <div className="mb-4 form-group">
          <label className="form-label">Precio Unitario</label>
          <div className="position-relative">
            <svg className="input-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
            </svg>
            <input
              type="number"
              className="form-control"
              placeholder="Ej. 15000.00"
              step="0.01"
              min="0"
              value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
            />
          </div>
          <small className="form-text text-muted">Precio de venta</small>
        </div>

        <div className="mb-4 form-group">
          <label className="form-label">Stock Disponible</label>
          <div className="position-relative">
            <svg className="input-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h1v7c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7h1c.6 0 1-.4 1-1s-.4-1-1-1h-1V4c0-1.1-.9-2-2-2H6C4.9 2 4 2.9 4 4v7H3c-.6 0-1 .4-1 1s.4 1 1 1z" />
            </svg>
            <input
              type="number"
              className="form-control"
              placeholder="Ej. 50"
              min="0"
              value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            />
          </div>
          <small className="form-text text-muted">Cantidad disponible en inventario</small>
        </div>

        <button type="submit" className="btn-submit w-100 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="me-2">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          Agregar Producto al Inventario
        </button>
      </form>
    </div>
  );
}

export default ProductosForm;
