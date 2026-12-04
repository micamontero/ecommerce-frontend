import { useSearchParams } from "react-router"
import PaymentResult from "../../components/payment-result/PaymentResult"

export default function PaymentPending() {
    const [params] = useSearchParams()
    const paymentId = params.get("payment_id")
    const status = params.get("collection_status") || params.get("status")
    const detail = paymentId ? `Pago ${paymentId}${status ? ` · ${status}` : ""}` : null

    return (
        <PaymentResult
            icon="bi-clock-history"
            title="Pago pendiente"
            message="Tu pago está siendo acreditado. Te avisaremos cuando se confirme."
            detail={detail}
        />
    )
}
