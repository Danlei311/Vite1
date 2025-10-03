import { useState } from 'react';
import './App.css'
import ProductosForm from './components/ProductosForm';
import ProductosCard from './components/ProductosCard';
import Inventario from './components/Inventario';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  const productosGuardados = JSON.parse(localStorage.getItem("productos")) || [];

  const [productos, setProductos] = useState(productosGuardados);

  const agregarProducto = (producto) => {
    const nuevos = [...productos, producto];
    setProductos(nuevos);
    localStorage.setItem("productos", JSON.stringify(nuevos));
  };

  const actualizarStock = (id, cantidad) => {
    const nuevos = productos.map(p => 
      p.id === id ? { ...p, stock: parseFloat(p.stock) + parseFloat(cantidad) } : p
    );
    setProductos(nuevos);
    localStorage.setItem("productos", JSON.stringify(nuevos));
  };

  const venderStock = (id, cantidad) => {
    const nuevos = productos.map(p => 
      p.id === id ? { ...p, stock: parseFloat(p.stock) - parseFloat(cantidad) } : p
    );
    setProductos(nuevos);
    localStorage.setItem("productos", JSON.stringify(nuevos));
  };

  const totalInventario = productos.reduce((acc, p) => {
    const precio = parseFloat(p.precio) || 0;
    const stock = parseFloat(p.stock) || 0;
    return acc + precio * stock;
  }, 0);

  const eliminarProducto = (id) => {
    const filtrados = productos.filter((p) => p.id !== id);
    setProductos(filtrados);
    localStorage.setItem("productos", JSON.stringify(filtrados));
  };

  return (
    <div className="app-bg">
      <Header />

      <div className="container my-5">
        <div className="mb-5">
          <ProductosForm onAgregar={agregarProducto} />
        </div>

        <div className="row g-4">
          {productos.map((p, index) => (
            <div className="col-md-4" key={index}>
              <ProductosCard id={p.id} nombre={p.nombre} 
              precio={p.precio} stock={p.stock} 
              onEliminar={eliminarProducto} onComprar={actualizarStock}
              onVender={venderStock}/>
            </div>
          ))}
        </div>

        {/* Total inventario */}
        <div className="mt-5">
          <Inventario total={totalInventario} />
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
