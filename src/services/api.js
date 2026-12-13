import axios from "axios"

// Instancia única de axios: baseURL y token JWT en un solo lugar
const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/api`
})

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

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
