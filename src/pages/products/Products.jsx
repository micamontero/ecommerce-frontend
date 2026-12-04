import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getProducts } from "../../services/product.service"
import { getCategories } from "../../services/category.service"
import ProductCard from "../../components/product-card/ProductCard"
import { useAuth } from "../../context/AuthContext"
import "./Products.css"

export default function Products() {

    const [products, setProducts] = useState([])
    const [categorias, setCategorias] = useState(["Todos"])
    const [loading, setLoading] = useState(true)
    const [categoria, setCategoria] = useState("Todos")
    const { role } = useAuth()

    // Las categorías se cargan desde /api/categories para que una nueva
    // aparezca en el filtro sin tocar el código del frontend.
    useEffect(() => {
        async function fetchData() {
            try {
                const [productsData, categoriesData] = await Promise.all([
                    getProducts(),
                    getCategories()
                ])
                setProducts(productsData)
                setCategorias(["Todos", ...categoriesData.map(c => c.name)])
            } catch {
                // Si falla /categories, caemos a las categorías de los productos
                const productsData = await getProducts().catch(() => [])
                setProducts(productsData)
                const names = [...new Set(productsData.map(p => p.category).filter(Boolean))]
                setCategorias(["Todos", ...names])
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const productosFiltrados = categoria === "Todos"
        ? products
        : products.filter(p => p.category === categoria)

    return (
        <>
            {/* HERO */}
            <section className="products-hero">
                <div className="container-custom">
                    <span className="products-hero__subtitle">Catálogo completo</span>
                    <h1 className="products-hero__title">Nuestros Cafés y Accesorios</h1>
                </div>
            </section>

            {/* LAYOUT */}
            <section className="products-page">
                <div className="container-custom products-layout">

                    {/* SIDEBAR */}
                    <aside className="filters">
                        <h3>Filtros</h3>
                        <div className="filter-group">
                            <h4>Categorías</h4>
                            {categorias.map(cat => (
                                <label key={cat} className={categoria === cat ? "filter-active" : ""}>
                                    <input
                                        type="radio"
                                        name="categoria"
                                        value={cat}
                                        checked={categoria === cat}
                                        onChange={() => setCategoria(cat)}
                                    />
                                    {cat}
                                </label>
                            ))}
                        </div>

                        {/* ACCESO AL PANEL DE ADMINISTRACIÓN */}
                        {role === "admin" && (
                            <Link to="/admin" className="filters__add-btn">
                                <i className="bi bi-plus-lg" /> Agregar producto
                            </Link>
                        )}
                    </aside>

                    {/* PRODUCTOS */}
                    <div className="products-container">
                        {loading ? (
                            <p className="loading-text">Cargando productos...</p>
                        ) : productosFiltrados.length === 0 ? (
                            <p className="loading-text">No hay productos en esta categoría.</p>
                        ) : (
                            productosFiltrados.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>

                </div>
            </section>
        </>
    )
}