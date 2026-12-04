import { Navigate } from "react-router"
import { useAuth } from "../../context/AuthContext"

// Route guard: redirige al login si no hay sesión y al inicio si el rol no coincide
export default function ProtectedRoute({ children, role }) {
    const { isAuthenticated, role: userRole } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (role && userRole !== role) {
        return <Navigate to="/" replace />
    }

    return children
}
