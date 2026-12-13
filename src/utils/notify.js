export function getErrorMessage(error, fallback = "Ocurrió un error. Intentá de nuevo.") {
    return error?.response?.data?.message || fallback
}
