import { useSearchParams } from "react-router"
import PaymentResult from "../../components/payment-result/PaymentResult"

export default function PaymentFailure() {
    const [params] = useSearchParams()
    const paymentId = params.get("payment_id")
    const status = params.get("collection_status") || params.get("status")
    const detail = paymentId ? `Pago ${paymentId}${status ? ` · ${status}` : ""}` : null

    return (
        <PaymentResult
            icon="bi-x-circle"
            title="Pago rechazado"
            message="No pudimos procesar el pago. Podés intentar de nuevo con otro medio de pago."
            detail={detail}
        />
    )
}
