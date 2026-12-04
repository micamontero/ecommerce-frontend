import { useEffect } from "react"
import { Link } from "react-router"
import { useOrder } from "../../context/OrderContext"
import "./CartDrawer.css"

export default function CartDrawer() {

    const {
        order, count, total, isCartOpen, changeQuantity,
        removeItemFromCart, clearCart, closeCart
    } = useOrder()

    useEffect(() => {
        if (!isCartOpen) return

        function handleKeyDown(event) {
            if (event.key === "Escape") closeCart()
        }

        document.addEventListener("keydown", handleKeyDown)
        document.body.style.overflow = "hidden"

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
            document.body.style.overflow = ""
        }
    }, [isCartOpen, closeCart])

    if (!isCartOpen) return null

    return (
        <div className="cart-drawer">
            <div className="cart-drawer__backdrop" onClick={closeCart} />

            <aside
                className="cart-drawer__panel"
                role="dialog"
                aria-modal="true"
                aria-label="Carrito de compras"
            >
                <header className="cart-drawer__header">
                    <div>
                        <span className="cart-drawer__eyebrow">Tu compra</span>
                        <h2>Carrito ({count})</h2>
                    </div>
                    <button
                        type="button"
                        className="cart-drawer__close"
                        onClick={closeCart}
                        aria-label="Cerrar carrito"
                    >
                        <i className="bi bi-x-lg" />
                    </button>
                </header>

                {order.length === 0 ? (
                    <div className="cart-drawer__empty">
                        <i className="bi bi-bag" />
                        <p>Tu carrito está vacío.</p>
                        <Link to="/products" className="btn-primary" onClick={closeCart}>
                            Ir al shop
                        </Link>
                    </div>
                ) : (
                    <ul className="cart-drawer__items">
                        {order.map(item => (
                            <li key={item.id} className="cart-drawer__item">
                                <img src={item.image} alt={item.name} className="cart-drawer__image" />

                                <div className="cart-drawer__info">
                                    <h3>{item.name}</h3>
                                    <span>${Number(item.price).toLocaleString("es-AR")} c/u</span>
                                    <div className="cart-drawer__quantity">
                                        <button
                                            type="button"
                                            onClick={() => changeQuantity(item.id, -1)}
                                            aria-label={`Restar ${item.name}`}
                                        >
                                            −
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() => changeQuantity(item.id, 1)}
                                            aria-label={`Sumar ${item.name}`}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="cart-drawer__item-right">
                                    <strong>
                                        ${(Number(item.price) * item.quantity).toLocaleString("es-AR")}
                                    </strong>
                                    <button
                                        type="button"
                                        className="cart-drawer__remove"
                                        onClick={() => removeItemFromCart(item.id)}
                                        aria-label={`Quitar ${item.name} del carrito`}
                                    >
                                        <i className="bi bi-trash" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <footer className="cart-drawer__footer">
                    <div className="cart-drawer__row">
                        <span>Productos</span>
                        <span>{count}</span>
                    </div>
                    <div className="cart-drawer__row cart-drawer__total">
                        <span>Total</span>
                        <span>${total.toLocaleString("es-AR")}</span>
                    </div>

                    <Link to="/cart" className="btn-primary cart-drawer__button" onClick={closeCart}>
                        Finalizar compra
                    </Link>

                    <div className="cart-drawer__secondary">
                        <button type="button" onClick={closeCart}>Seguir comprando</button>
                        <button
                            type="button"
                            onClick={clearCart}
                            disabled={order.length === 0}
                        >
                            Vaciar carrito
                        </button>
                    </div>
                </footer>
            </aside>
        </div>
    )
}
