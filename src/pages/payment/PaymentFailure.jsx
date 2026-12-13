import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import PaymentResult from "../../components/payment-result/PaymentResult"
import { getOrderPayments, verifyPayment } from "../../services/order.service"
import { useAuth } from "../../context/AuthContext"

export default function PaymentFailure() {
    const [params] = useSearchParams()
    const { isAuthenticated } = useAuth()
    const paymentId = params.get("payment_id")
    const status = params.get("collection_status") || params.get("status")
    const orderId = params.get("orderId") || params.get("external_reference")
    const [detail, setDetail] = useState(
        paymentId ? `Pago ${paymentId}${status ? ` · ${status}` : ""}` : null
    )

    useEffect(() => {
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
            } catch {}
        }
        load()
    }, [orderId, paymentId, status, isAuthenticated])

    return (
        <PaymentResult
            icon="bi-x-circle"
            title="Pago rechazado"
            message="No pudimos procesar el pago. Podés intentar de nuevo con otro medio de pago."
            detail={detail}
        />
    )
}
