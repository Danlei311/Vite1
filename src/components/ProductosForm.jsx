import '../styles/ProductosForm.css'

function ProductosForm() {
  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">Agregar Producto</h5>
      <form>
        <div className="mb-3">
          <label className="form-label">ID</label>
          <input type="text" className="form-control" placeholder="Ej. 001" />
        </div>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input type="text" className="form-control" placeholder="Ej. Laptop" />
        </div>
        <div className="mb-3">
          <label className="form-label">Precio</label>
          <input type="number" className="form-control" placeholder="Ej. 15000" />
        </div>
        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input type="number" className="form-control" placeholder="Ej. 5" />
        </div>
        <button type="button" className="btn btn-primary w-100">
          Agregar Producto
        </button>
      </form>
    </div>
  );
}

export default ProductosForm;
