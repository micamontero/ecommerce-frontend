// Unifica los mensajes de error de axios para mostrarlos con SweetAlert2
export function getErrorMessage(error, fallback = "Ocurrió un error. Intentá de nuevo.") {
    return error?.response?.data?.message || fallback
}
