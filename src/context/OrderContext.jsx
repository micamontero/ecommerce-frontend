import { createContext, useContext, useEffect, useState } from 'react'
import { postOrder, postPreference } from '../services/order.service'

const OrderContext = createContext()
const CART_KEY = 'cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(loadCart)
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(order))
  }, [order])

  const count = order.reduce((acc, item) => acc + item.quantity, 0)
  const total = order.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)

  function addItemToCart(product) {
    const id = product.id ?? product._id
    setOrder((prev) => {
      const exists = prev.some((item) => item.id === id)
      if (exists) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, id, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  function changeQuantity(id, delta) {
    setOrder((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    )
  }

  function openCart() {
    setIsCartOpen(true)
  }

  function closeCart() {
    setIsCartOpen(false)
  }

  function removeItemFromCart(id) {
    setOrder((prev) => prev.filter((item) => item.id !== id))
  }

  function clearCart() {
    setOrder([])
  }

  function restoreCart(items) {
    setOrder(items)
  }

  async function createOrder() {
    const items = order.map((item) => ({ product: item.id ?? item._id, quantity: item.quantity }))
    const savedOrder = await postOrder({ items })
    return savedOrder
  }

  async function checkout(_cartItems, orderId) {
    if (!orderId) {
      throw new Error('Falta orderId para iniciar el pago')
    }
    const { init_point } = await postPreference(orderId)
    window.location.href = init_point
  }

  return (
    <OrderContext.Provider
      value={{
        order,
        count,
        total,
        isCartOpen,
        addItemToCart,
        changeQuantity,
        removeItemFromCart,
        clearCart,
        openCart,
        closeCart,
        restoreCart,
        createOrder,
        checkout
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export const useOrder = () => useContext(OrderContext)
