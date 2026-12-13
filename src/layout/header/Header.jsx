import { useState } from "react"
import "./Header.css"
import { NavLink, Link } from "react-router"
import { useAuth } from "../../context/AuthContext"
import { useOrder } from "../../context/OrderContext"

function Header() {

    const [menuOpen, setMenuOpen] = useState(false)
    const { user, role, isAuthenticated, logout } = useAuth()
    const { count, openCart } = useOrder()

    function closeMenu() {
        setMenuOpen(false)
    }

    return (
        <header className="header">
            <nav
                className="navbar container-custom"
                aria-label="Menú principal"
            >
                <div className="navbar__top">
                    <Link to="/" className="navbar__logo" onClick={closeMenu}>
                        <span className="navbar__brand">AURA</span>
                        <span className="navbar__tagline">COFFEE ROASTERS</span>
                    </Link>

                    <button
                        className={`navbar-toggler ${menuOpen ? "navbar-toggler--open" : ""}`}
                        type="button"
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-expanded={menuOpen}
                        aria-controls="menuPrincipal"
                        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    >
                        <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} />
                    </button>
                </div>

                <div
                    className={`navbar-collapse ${menuOpen ? "navbar-collapse--open" : ""}`}
                    id="menuPrincipal"
                >
                    <ul className="navbar__links">
                        <li>
                            <NavLink to="/" className="nav-link" onClick={closeMenu}>
                                Inicio
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/products" className="nav-link" onClick={closeMenu}>
                                Shop
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                                Nosotros
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                                Contacto
                            </NavLink>
                        </li>
                        {role === "admin" && (
                            <>
                                <li>
                                    <NavLink to="/admin" className="nav-link" onClick={closeMenu}>
                                        Admin Productos
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/admin/users" className="nav-link" onClick={closeMenu}>
                                        Admin Usuarios
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>

                    <div className="navbar__actions">
                        <NavLink to="/products" className="navbar__icon" aria-label="Buscar" onClick={closeMenu}>
                            <i className="bi bi-search" />
                        </NavLink>

                        {isAuthenticated ? (
                            <>
                                <NavLink to="/orders" className="navbar__login" onClick={closeMenu}>
                                    Mis pedidos
                                </NavLink>
                                <span className="navbar__user" title={user?.email}>
                                    {user?.avatar && (
                                        <img src={user.avatar} alt={user.name} className="navbar__avatar" />
                                    )}
                                    <span className="navbar__user-name">
                                        Hola, {user?.name || user?.email || role}
                                    </span>
                                </span>
                                <button
                                    type="button"
                                    className="navbar__logout"
                                    onClick={() => { logout(); closeMenu() }}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <NavLink to="/login" className="navbar__login" onClick={closeMenu}>
                                Login
                            </NavLink>
                        )}

                        <button
                            type="button"
                            className="navbar__icon navbar__cart navbar__cart-button"
                            aria-label={`Carrito, ${count} productos`}
                            onClick={() => { openCart(); closeMenu() }}
                        >
                            <i className="bi bi-bag" />
                            <span className="navbar__cart-count">{count}</span>
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header