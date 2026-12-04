import axios from "axios"

// Una única instancia de axios para toda la app: base URL y token en un solo lugar
const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/api`
})

// Antes de cada petición, si hay sesión guardada, mandamos el token JWT
api.interceptors.request.use(config => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// El backend usa Mongoose (_id); los componentes esperan id.
// También normalizamos la categoría populada a un string.
function normalizeEntity(value) {
    if (Array.isArray(value)) {
        return value.map(normalizeEntity)
    }
    if (value && typeof value === "object") {
        const result = { ...value }
        if (result._id && !result.id) {
            result.id = String(result._id)
        }
        if (result.category && typeof result.category === "object" && result.category.name) {
            result.category = result.category.name
        }
        if (Array.isArray(result.items)) {
            result.items = result.items.map(normalizeEntity)
        }
        return result
    }
    return value
}

api.interceptors.response.use(response => {
    response.data = normalizeEntity(response.data)
    return response
})

export default api
