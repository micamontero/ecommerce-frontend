import { Link } from "react-router"
import "./PaymentResult.css"

export default function PaymentResult({ icon, title, message, detail }) {
    return (
        <section className="payment-result">
            <div className="container-custom payment-result__inner">
                <i className={`bi ${icon}`} />
                <h1>{title}</h1>
                <p>{message}</p>
                {detail && <p className="payment-result__detail">{detail}</p>}
                <div className="payment-result__actions">
                    <Link to="/products" className="btn-primary">Seguir comprando</Link>
                    <Link to="/" className="payment-result__link">Volver al inicio</Link>
                </div>
            </div>
        </section>
    )
}
