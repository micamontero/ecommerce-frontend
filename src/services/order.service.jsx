import api from "./api"

export async function postOrder(orderData) {
    const response = await api.post("/orders", orderData)
    return response.data
}

export async function getOrders() {
    const response = await api.get("/orders")
    return response.data
}

export async function postPreference(orderId) {
    const response = await api.post('/payments/create-preference', { orderId })
    return response.data
}

export async function verifyPayment(orderId) {
    const response = await api.get(`/payments/verify/${orderId}`)
    return response.data
}

export async function getOrderPayments(orderId) {
    const response = await api.get(`/payments/order/${orderId}`)
    return response.data
}
