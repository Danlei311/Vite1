import './App.css'
import ProductosForm from './components/ProductosForm';
import ProductosCard from './components/ProductosCard';
import Inventario from './components/Inventario';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  return (
    <div className="app-bg">
      <Header />

      <div className="container my-5">
        {/* Formulario */}
        <div className="mb-5">
          <ProductosForm />
        </div>

        {/* Cards de productos */}
        <div className="row g-4">
          <div className="col-md-4">
            <ProductosCard id="1" nombre="Laptop" precio="15000" stock="5" />
          </div>
          <div className="col-md-4">
            <ProductosCard id="2" nombre="Mouse" precio="300" stock="20" />
          </div>
          <div className="col-md-4">
            <ProductosCard id="3" nombre="Teclado" precio="500" stock="10" />
          </div>
        </div>

        {/* Total inventario */}
        <div className="mt-5">
          <Inventario total="15,800" />
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
