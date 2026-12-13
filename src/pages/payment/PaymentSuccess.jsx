import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import PaymentResult from "../../components/payment-result/PaymentResult"
import { getOrderPayments, verifyPayment } from "../../services/order.service"
import { useOrder } from "../../context/OrderContext"
import { useAuth } from "../../context/AuthContext"

export default function PaymentSuccess() {
    const [params] = useSearchParams()
    const { clearCart } = useOrder()
    const { isAuthenticated } = useAuth()
    const paymentId = params.get("payment_id")
    const status = params.get("collection_status") || params.get("status")
    const orderId = params.get("orderId") || params.get("external_reference")
    const [detail, setDetail] = useState(
        paymentId ? `Pago ${paymentId}${status ? ` · ${status}` : ""}` : null
    )

    useEffect(() => {
        clearCart()
        if (!orderId || !isAuthenticated) return
        async function load() {
            try {
                const verify = await verifyPayment(orderId)
                const data = await getOrderPayments(orderId)
                const mp = data?.payments?.[0]
                const parts = [
                    mp?.id ? `Pago ${mp.id}` : paymentId ? `Pago ${paymentId}` : null,
                    mp?.status || status || verify?.status,
                    data?.orderStatus ? `orden ${data.orderStatus}` : null
                ].filter(Boolean)
                if (parts.length) setDetail(parts.join(" · "))
            } catch {
            }
        }
        load()
    }, [orderId, paymentId, status, isAuthenticated, clearCart])

    return (
        <PaymentResult
            icon="bi-check-circle"
            title="¡Pago aprobado!"
            message="Tu compra fue confirmada. Podés ver el estado de tu pedido en Mis pedidos."
            detail={detail}
        />
    )
}
