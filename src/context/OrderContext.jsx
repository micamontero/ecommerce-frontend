import { createContext, useContext, useState } from "react"
import { postOrder, postPreference } from "../services/order.service"

const OrderContext = createContext()

export function OrderProvider({ children }) {

    const [order, setOrder] = useState([])
    const [isCartOpen, setIsCartOpen] = useState(false)

    // count y total se calculan siempre desde el carrito: nunca quedan desincronizados
    const count = order.reduce((acc, item) => acc + item.quantity, 0)
    const total = order.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)

    // Si el producto ya está, incrementa su quantity; si no, lo agrega con 1
    function addItemToCart(product) {
        const id = product.id ?? product._id
        setOrder(prev => {
            const exists = prev.some(item => item.id === id)
            if (exists) {
                return prev.map(item =>
                    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                )
            }
            return [...prev, { ...product, id, quantity: 1 }]
        })
        setIsCartOpen(true)
    }

    function changeQuantity(id, delta) {
        setOrder(prev => prev.map(item =>
            item.id === id
                ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                : item
        ))
    }

    function openCart() {
        setIsCartOpen(true)
    }

    function closeCart() {
        setIsCartOpen(false)
    }

    function removeItemFromCart(id) {
        setOrder(prev => prev.filter(item => item.id !== id))
    }

    function clearCart() {
        setOrder([])
    }

    // Se usa si falla el pago para no hacerle perder la compra al usuario
    function restoreCart(items) {
        setOrder(items)
    }

    // Guarda la orden en el backend y vacía el carrito.
    // El precio final lo recalcula el servidor desde los productos de la base.
    async function createOrder() {
        const items = order.map(item => ({ product: item.id, quantity: item.quantity }))
        const savedOrder = await postOrder({ items, total })
        clearCart()
        return savedOrder
    }

    // Pide la preferencia a MercadoPago y redirige a la página de pago.
    // orderId vincula la preferencia con la orden para actualizarla desde el webhook.
    async function checkout(cartItems = order, orderId) {
        const mpItems = cartItems.map(item => ({
            title: item.name,
            quantity: item.quantity,
            unit_price: Number(item.price),
            currency_id: "ARS"
        }))
        const { init_point } = await postPreference(mpItems, orderId)
        window.location.href = init_point
    }

    return (
        <OrderContext.Provider value={{
            order, count, total, isCartOpen,
            addItemToCart, changeQuantity, removeItemFromCart, clearCart,
            openCart, closeCart, restoreCart, createOrder, checkout
        }}>
            {children}
        </OrderContext.Provider>
    )
}

export const useOrder = () => useContext(OrderContext)
