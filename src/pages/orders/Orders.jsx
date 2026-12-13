import { useEffect, useState } from "react"
import { Link } from "react-router"
import Swal from "sweetalert2"
import { getOrders, verifyPayment } from "../../services/order.service"
import { useAuth } from "../../context/AuthContext"
import { getErrorMessage } from "../../utils/notify"
import "./Orders.css"

const statusLabel = { pending: "Pendiente", paid: "Pagada", cancelled: "Cancelada" }

export default function Orders() {
    const { isAuthenticated } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [verifyingId, setVerifyingId] = useState(null)

    useEffect(() => {
        if (!isAuthenticated) return
        async function load() {
            try {
                const data = await getOrders()
                setOrders(Array.isArray(data) ? data : [])
            } catch {
                setError("No pudimos cargar tus pedidos.")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [isAuthenticated])

    async function handleVerify(orderId) {
        setVerifyingId(orderId)
        try {
            const result = await verifyPayment(orderId)
            setOrders((prev) =>
                prev.map((o) =>
                    String(o.id || o._id) === String(orderId)
                        ? { ...o, status: result.status || o.status }
                        : o
                )
            )
            const paid = result.status === "paid"
            Swal.fire({
                icon: paid ? "success" : "info",
                title: paid ? "Pago confirmado" : "Pago no confirmado",
                text: paid
                    ? "La orden quedó marcada como pagada."
                    : (result.message || `Estado del pago: ${result.payment?.status || "sin pago asociado"}`),
                timer: 2200,
                showConfirmButton: !paid
            })
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "No se pudo verificar el pago",
                text: getErrorMessage(err)
            })
        } finally {
            setVerifyingId(null)
        }
    }

    if (!isAuthenticated) {
        return (
            <section className="orders-page">
                <div className="container-custom orders-page__inner">
                    <h1>Mis pedidos</h1>
                    <p>Iniciá sesión para ver tus pedidos.</p>
                    <Link to="/login" className="btn-primary">Iniciar sesión</Link>
                </div>
            </section>
        )
    }

    return (
        <section className="orders-page">
            <div className="container-custom">
                <h1 className="orders-page__title">Mis pedidos</h1>
                {loading && <p>Cargando pedidos...</p>}
                {error && <p className="orders-page__error">{error}</p>}
                {!loading && !error && orders.length === 0 && (
                    <p className="orders-page__empty">Todavía no tenés pedidos.</p>
                )}
                <ul className="orders-list">
                    {orders.map((order) => {
                        const id = order.id || order._id
                        return (
                            <li key={id} className="orders-card">
                                <div className="orders-card__head">
                                    <span className="orders-card__id">#{String(id).slice(-6)}</span>
                                    <span className={`orders-card__status orders-card__status--${order.status}`}>
                                        {statusLabel[order.status] || order.status}
                                    </span>
                                </div>
                                <ul className="orders-card__items">
                                    {(order.items || []).map((item, i) => (
                                        <li key={i}>
                                            {item.name} x{item.quantity} — ${Number(item.price).toLocaleString("es-AR")}
                                        </li>
                                    ))}
                                </ul>
                                <div className="orders-card__footer">
                                    <span>{new Date(order.createdAt).toLocaleDateString("es-AR")}</span>
                                    <div className="orders-card__actions">
                                        <strong>${Number(order.total).toLocaleString("es-AR")}</strong>
                                        {order.status === "pending" && (
                                            <button
                                                type="button"
                                                className="btn-secondary orders-card__verify"
                                                onClick={() => handleVerify(id)}
                                                disabled={verifyingId === id}
                                            >
                                                {verifyingId === id ? "Verificando..." : "Verificar pago"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}
