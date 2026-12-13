import { useState } from "react"
import { Link, useNavigate } from "react-router"
import Swal from "sweetalert2"
import { useOrder } from "../../context/OrderContext"
import { useAuth } from "../../context/AuthContext"
import { getErrorMessage } from "../../utils/notify"
import "./Cart.css"

export default function Cart() {

    const {
        order, count, total, changeQuantity, removeItemFromCart,
        clearCart, restoreCart, createOrder, checkout
    } = useOrder()
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()
    const [processing, setProcessing] = useState(false)

    async function handleFinalize() {
        if (!isAuthenticated) {
            const { isConfirmed } = await Swal.fire({
                icon: "info",
                title: "Creá tu cuenta para comprar",
                text: "Para finalizar la compra necesitás una cuenta con tus datos.",
                confirmButtonText: "Crear cuenta",
                showCancelButton: true,
                cancelButtonText: "Cancelar",
            })
            if (isConfirmed) {
                navigate("/register", { state: { from: "/cart" } })
            }
            return
        }

        const items = [...order]
        setProcessing(true)

        let savedOrder
        try {
            savedOrder = await createOrder()
        } catch (error) {
            setProcessing(false)
            Swal.fire({
                icon: 'error',
                title: 'No pudimos crear la orden',
                text: getErrorMessage(error)
            })
            return
        }

        const orderId = savedOrder?.orderId || savedOrder?.order?._id || savedOrder?.order?.id || savedOrder?.id || savedOrder?._id
        try {
            await checkout(items, orderId)
            clearCart()
        } catch (error) {
            restoreCart(items)
            setProcessing(false)
            Swal.fire({
                icon: 'error',
                title: 'No pudimos iniciar el pago',
                text: getErrorMessage(error, 'Tu carrito sigue disponible. Intenta de nuevo.')
            })
        }
    }

    return (
        <>
            <section className="cart-hero">
                <div className="container-custom">
                    <span className="cart-hero__subtitle">Tu compra</span>
                    <h1 className="cart-hero__title">Carrito</h1>
                </div>
            </section>

            <section className="cart">
                <div className="container-custom">

                    {order.length === 0 ? (
                        <div className="cart-empty">
                            <i className="bi bi-bag" />
                            <h2>Tu carrito está vacío</h2>
                            <p>Explorá la tienda y encontrá tu próximo café.</p>
                            <Link to="/products" className="btn-primary">Ir al shop</Link>
                        </div>
                    ) : (
                        <div className="cart-layout">

                            <ul className="cart-items">
                                {order.map(item => (
                                    <li key={item.id} className="cart-item">
                                        <img src={item.image} alt={item.name} className="cart-item__image" />
                                        <div className="cart-item__info">
                                            <h3 className="cart-item__name">{item.name}</h3>
                                            <span className="cart-item__unit">
                                                ${Number(item.price).toLocaleString("es-AR")} c/u
                                            </span>
                                            <div className="cart-item__quantity">
                                                <button
                                                    type="button"
                                                    onClick={() => changeQuantity(item.id, -1)}
                                                    aria-label={`Restar ${item.name}`}
                                                >
                                                    −
                                                </button>
                                                <span>Cantidad: {item.quantity}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => changeQuantity(item.id, 1)}
                                                    aria-label={`Sumar ${item.name}`}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                        <div className="cart-item__right">
                                            <span className="cart-item__subtotal">
                                                ${(Number(item.price) * item.quantity).toLocaleString("es-AR")}
                                            </span>
                                            <button
                                                type="button"
                                                className="cart-item__remove"
                                                onClick={() => removeItemFromCart(item.id)}
                                                aria-label={`Quitar ${item.name} del carrito`}
                                            >
                                                <i className="bi bi-trash" /> Quitar
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <aside className="cart-summary">
                                <h2>Resumen</h2>
                                <div className="cart-summary__row">
                                    <span>Productos</span>
                                    <span>{count}</span>
                                </div>
                                <div className="cart-summary__row cart-summary__total">
                                    <span>Total</span>
                                    <span>${total.toLocaleString("es-AR")}</span>
                                </div>

                                <button
                                    type="button"
                                    className="btn-primary cart-summary__btn"
                                    onClick={handleFinalize}
                                    disabled={processing}
                                >
                                    {processing ? "Procesando..." : "Finalizar compra"}
                                </button>
                                <button
                                    type="button"
                                    className="btn-secondary cart-summary__btn"
                                    onClick={clearCart}
                                    disabled={processing}
                                >
                                    Vaciar carrito
                                </button>
                            </aside>

                        </div>
                    )}

                </div>
            </section>
        </>
    )
}
