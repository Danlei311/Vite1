/* eslint-disable react/prop-types */
import { useState } from 'react';
import '../styles/ProductosCard.css'

function ProductosCard({ id, nombre, precio, stock, onEliminar, onComprar, onVender }) {

  const [cantidad, setCantidad] = useState("");
  const getStockStatus = (stock) => {
    if (stock > 20) return 'stock-high';
    if (stock > 10) return 'stock-medium';
    return 'stock-low';
  };

  const handleAgregar = () => {
    if (!cantidad || cantidad <= 0) return;
    onComprar(id, cantidad);
    setCantidad("");
  };

  const handleVender = () => {
    if (!cantidad || cantidad <= 0) return;
    onVender(id, cantidad);
    setCantidad("");
  };

  return (
    <>
      <div className="card product-card h-100">
        <div className="card-header">
          <h5 className="card-title">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 6h-4V3c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H3c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM11 3h2v3h-2V3zm9 16H4V8h4v1h2V8h4v1h2V8h4v11z" />
            </svg>
            {nombre}
          </h5>
          <h6 className="card-subtitle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            ID: {id}
          </h6>
        </div>

        <div className="card-body">
          <div className="product-info">
            <div className="info-item">
              <span className="info-label">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
                </svg>
                Precio:
              </span>
              <span className="info-value price-value">
                {"$" + precio}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 13h1v7c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-7h1c.6 0 1-.4 1-1s-.4-1-1-1h-1V4c0-1.1-.9-2-2-2H6C4.9 2 4 2.9 4 4v7H3c-.6 0-1 .4-1 1s.4 1 1 1z" />
                </svg>
                Stock:
              </span>
              <span className={`info-value ${getStockStatus(stock)}`}>
                {stock} unidades
              </span>
            </div>
          </div>

          <div className="card-actions">
            <button className="btn-comprar" data-bs-toggle="modal"
              data-bs-target={`#modalCompra-${id}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 
              0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 
              2-2-.9-2-2-2zM7.82 14h8.36c.75 0 
              1.41-.41 1.75-1.03l3.58-6.49A1 
              1 0 0019.58 5H6.21l-.94-2H1v2h2l3.6 
              7.59-1.35 2.44C4.52 15.37 5.48 
              17 7 17h12v-2H7l1.1-2z"/>
              </svg>
              Comprar
            </button>
            <button className="btn-vender" data-bs-toggle="modal"
              data-bs-target={`#modalVender-${id}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-bag-fill" viewBox="0 0 16 16">
                <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4z" />
              </svg>
              Vender
            </button>
            <button className="btn-delete" onClick={() => onEliminar(id)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
              </svg>
              Eliminar
            </button>
          </div>
        </div>

      </div>
      {/* Modal Compra */}
      <div className="modal fade" id={`modalCompra-${id}`} tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content shadow">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">Comprar {nombre}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <label>Cantidad a agregar:</label>
              <input
                type="number"
                className="form-control mt-2"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                min="1"
              />
            </div>
            <div className="modal-footer">
              <button className="btn btn-danger" data-bs-dismiss="modal">Cancelar</button>
              <button className="btn btn-success" onClick={handleAgregar}>Agregar</button>
            </div>
          </div>
        </div>
      </div>
      {/* Modal Compra */}
      <div className="modal fade" id={`modalVender-${id}`} tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content shadow">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">Vender {nombre}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <label>Cantidad a Vender:</label>
              <input
                type="number"
                className="form-control mt-2"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                min="1"
              />
            </div>
            <div className="modal-footer">
              <button className="btn btn-danger" data-bs-dismiss="modal">Cancelar</button>
              <button className="btn btn-success" onClick={handleVender}>Vender</button>
            </div>
          </div>
        </div>
      </div>
    </>




  );
}

export default ProductosCard;
