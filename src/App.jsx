import './App.css'
import Home from './pages/home/Home'
import Contact from './pages/contact/Contact'
import About from './pages/about/About'
import Header from './layout/header/Header'
import Footer from './layout/footer/Footer'
import { Route, Routes } from 'react-router'
import AdminProducts from './pages/admin/products/AdminProducts'
import Products from './pages/products/Products'
import ProductDetail from './pages/product-detail/ProductDetail'
import Register from './pages/register/Register'
import Login from './pages/login/Login'
import AdminUsers from './pages/admin/users/AdminUsers'
import NotFound from './pages/not-found/NotFound'
import Cart from './pages/cart/Cart'
import Orders from './pages/orders/Orders'
import PaymentSuccess from './pages/payment/PaymentSuccess'
import PaymentFailure from './pages/payment/PaymentFailure'
import PaymentPending from './pages/payment/PaymentPending'
import ProtectedRoute from './components/protected-route/ProtectedRoute'
import CartDrawer from './components/cart-drawer/CartDrawer'

function App() {

  return (
    <>

      <Header />
      <CartDrawer />

      <main className="main-container">

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/failure" element={<PaymentFailure />} />
          <Route path="/payment/pending" element={<PaymentPending />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminProducts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />

        </Routes>

      </main>

      <Footer />
    </>
  )
}

export default App
