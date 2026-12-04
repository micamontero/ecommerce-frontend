import { useSearchParams } from "react-router"
import PaymentResult from "../../components/payment-result/PaymentResult"

export default function PaymentSuccess() {
    const [params] = useSearchParams()
    const paymentId = params.get("payment_id")
    const status = params.get("collection_status") || params.get("status")
    const detail = paymentId ? `Pago ${paymentId}${status ? ` · ${status}` : ""}` : null

    return (
        <PaymentResult
            icon="bi-check-circle"
            title="¡Pago aprobado!"
            message="Tu compra fue confirmada. Te enviamos el detalle por correo electrónico."
            detail={detail}
        />
    )
}
