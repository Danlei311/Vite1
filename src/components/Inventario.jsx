/* eslint-disable react/prop-types */
import '../styles/Inventario.css'

function Inventario({ total }) {
  return (
    <div className="alert alert-info text-center shadow-sm">
      <h5>Total del Inventario: ${total}</h5>
    </div>
  );
}

export default Inventario;
