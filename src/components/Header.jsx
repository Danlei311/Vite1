import '../styles/Header.css'

function Header() {
  return (
    <header className="header py-3">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <div className="header-content text-center w-100">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <svg className="header-icon me-3" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
              </svg>
              <h1 className="header-title mb-0">Gestor de Productos</h1>
            </div>
            <p className="header-subtitle mb-0">
              Administra tu inventario de manera simple y elegante
            </p>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
