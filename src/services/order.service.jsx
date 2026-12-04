import api from "./api"

// items: [{ product: "<id>", quantity: 2 }]
export async function postOrder(orderData) {
    const response = await api.post("/orders", orderData)
    return response.data
}

export async function getOrders() {
    const response = await api.get("/orders")
    return response.data
}

// items en el formato de MercadoPago: [{ title, quantity, unit_price, currency_id }]
// orderId (opcional) se manda como external_reference para actualizar la orden en el webhook
// Devuelve { init_point, id }
export async function postPreference(items, orderId) {
    const response = await api.post("/payments/create-preference", { items, orderId })
    return response.data
}
