import api from "./api"

export async function getProducts() {
    const response = await api.get("/products")
    return response.data
}

export async function getProductById(id) {
    const response = await api.get(`/products/${id}`)
    return response.data
}

// Los datos se envían como FormData porque pueden incluir la imagen (Cloudinary)
export async function createProduct(data) {
    const response = await api.post("/products", data)
    return response.data
}

export async function updateProduct(id, data) {
    const response = await api.put(`/products/${id}`, data)
    return response.data
}

export async function deleteProduct(id) {
    await api.delete(`/products/${id}`)
}
