import { createContext, useContext, useEffect, useState } from "react"
import { getStoredSession, clearSession } from "../utils/auth"

const AuthContext = createContext()

export function AuthProvider({ children }) {

    const [session, setSession] = useState(getStoredSession)

    useEffect(() => {
        function handleStorage() {
            setSession(getStoredSession())
        }

        window.addEventListener("storage", handleStorage)
        return () => window.removeEventListener("storage", handleStorage)
    }, [])

    function login(token, user) {
        localStorage.setItem("token", token)
        localStorage.setItem("user", JSON.stringify(user))
        setSession(getStoredSession())
    }

    function logout() {
        clearSession()
        setSession(null)
    }

    return (
        <AuthContext.Provider value={{
            user: session?.user ?? null,
            role: session?.role ?? null,
            isAuthenticated: Boolean(session),
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
