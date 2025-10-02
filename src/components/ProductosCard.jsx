/* eslint-disable react/prop-types */

import '../styles/ProductosCard.css'

function ProductosCard({ id, nombre, precio, stock }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{nombre}</h5>
        <h6 className="card-subtitle mb-2 text-muted">ID: {id}</h6>
        <p className="card-text">
          Precio: ${precio} <br />
          Stock: {stock}
        </p>
        <div className="d-flex justify-content-between">
          <button className="btn btn-warning btn-sm">Editar</button>
          <button className="btn btn-danger btn-sm">Eliminar</button>
        </div>
      </div>
    </div>
  );
}

export default ProductosCard;
