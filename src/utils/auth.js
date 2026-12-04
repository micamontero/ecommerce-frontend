// Lee el payload del JWT (segunda parte del token, en Base64).
// Esto NO verifica la firma: solo sirve para leer datos como el rol.
// La verificación real la hace el backend con JWT_SECRET.
export function decodeToken(token) {
    try {
        const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
        const json = decodeURIComponent(
            atob(base64)
                .split("")
                .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        )
        return JSON.parse(json)
    } catch {
        return null
    }
}

export function clearSession() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
}

// Recupera la sesión guardada. Si el token no existe, está roto o venció, la limpia.
export function getStoredSession() {
    const token = localStorage.getItem("token")
    if (!token) return null

    const payload = decodeToken(token)
    if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
        clearSession()
        return null
    }

    let storedUser = null
    const userJson = localStorage.getItem("user")
    if (userJson) {
        try {
            storedUser = JSON.parse(userJson)
        } catch {
            storedUser = null
        }
    }

    return {
        token,
        user: {
            name: storedUser?.name || payload.name,
            email: storedUser?.email || payload.email,
            role: storedUser?.role || payload.role,
            avatar: storedUser?.avatar || ""
        },
        role: payload.role
    }
}
