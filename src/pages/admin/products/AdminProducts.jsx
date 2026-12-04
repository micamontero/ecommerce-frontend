import { useForm } from "react-hook-form"
import "./AdminProducts.css"
import Swal from "sweetalert2"
import { useEffect, useRef, useState } from "react"
import ProductRow from "../../../components/product-row/ProductRow"
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../../services/product.service"
import { getCategories } from "../../../services/category.service"
import { getErrorMessage } from "../../../utils/notify"

function AdminProducts() {

    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [editingProductId, setEditingProductId] = useState(null)
    const [loading, setLoading] = useState(true)
    const formRef = useRef(null)

    // Hook de formularios
    const { register, handleSubmit, setValue, reset, formState: { errors, isValid } } = useForm({
        mode: "onBlur",
        defaultValues: { category: "", stock: 0 }
    })

    useEffect(() => {
        obtenerProductos()
        obtenerCategorias()
    }, [])

    async function obtenerProductos() {
        setLoading(true)
        try {
            const data = await getProducts()
            setProducts(data)
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: getErrorMessage(error, "No pudimos cargar los productos."),
            })
        } finally {
            setLoading(false)
        }
    }

    async function obtenerCategorias() {
        try {
            const data = await getCategories()
            setCategories(data)
        } catch (error) {
            console.log(error)
        }
    }

    // El formulario lleva imagen: se envía como FormData y Multer la sube a Cloudinary
    function buildFormData(data) {
        const formData = new FormData()
        formData.append("name", data.name)
        formData.append("price", data.price)
        formData.append("description", data.description)
        formData.append("category", data.category)
        formData.append("stock", Number.isNaN(data.stock) ? 0 : data.stock)
        if (data.image && data.image.length > 0) {
            formData.append("image", data.image[0])
        }
        return formData
    }

    async function onSubmitForm(data) {
        try {
            if (editingProductId) {
                await updateProduct(editingProductId, buildFormData(data))
                Swal.fire({
                    icon: "success",
                    title: "Producto actualizado",
                    text: `El producto ${data.name} fue actualizado correctamente.`,
                })
            } else {
                await createProduct(buildFormData(data))
                Swal.fire({
                    icon: "success",
                    title: "Producto agregado",
                    text: `El producto ${data.name} fue agregado correctamente.`,
                })
            }

            reset()                   // limpia el formulario
            setEditingProductId(null) // vuelve a modo creación
            obtenerProductos()        // actualiza la tabla

        } catch (error) {
            console.log(error)
            Swal.fire({
                icon: "error",
                title: "Error",
                text: getErrorMessage(error, "Ocurrió un error. Por favor intentá de nuevo."),
            })
        }
    }

    function handleEdit(id) {
        const productToEdit = products.find(product => product.id === id)
        if (productToEdit) {
            setValue("name", productToEdit.name)
            setValue("price", productToEdit.price)
            setValue("description", productToEdit.description)
            setValue("category", productToEdit.category)
            setValue("stock", productToEdit.stock ?? 0)
            setEditingProductId(id)
            formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
            document.getElementById("prod-name")?.focus({ preventScroll: true })
        }
    }

    async function handleDelete(id) {
        const result = await Swal.fire({
            icon: "warning",
            title: "¿Desea eliminarlo?",
            text: "Esta acción no se puede deshacer.",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        })

        if (!result.isConfirmed) return

        try {
            await deleteProduct(id)
            Swal.fire({
                icon: "success",
                title: "Producto eliminado",
                text: "El producto fue eliminado correctamente.",
            })
            obtenerProductos()
        } catch {
            Swal.fire({
                icon: "error",
                title: "Error al eliminar",
                text: "Ocurrió un error. Por favor intentá de nuevo.",
            })
        }
    }

    return (
        <>
            {/* HERO */}
            <section className="admin-hero">
                <div className="container-custom">
                    <span className="admin-hero__subtitle">Panel de control</span>
                    <h1 className="admin-hero__title">Administrador de productos</h1>
                </div>
            </section>

            {/* TABLA */}
            <section className="admin-products">
                <div className="container-custom">
                    <div className="table-responsive">
                        <table className="products-table">
                            <thead>
                                <tr>
                                    <th>Foto</th>
                                    <th>Nombre</th>
                                    <th>Fecha</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="loading-text">
                                            Cargando productos...
                                        </td>
                                    </tr>
                                ) : products.map((product) => (
                                    <ProductRow
                                        key={product.id}
                                        product={product}
                                        handleEdit={handleEdit}
                                        handleDelete={handleDelete}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* FORMULARIO */}
            <section className="admin-form" ref={formRef}>
                <div className="admin-form__inner">

                    <div className="admin-form__header">
                        <span className="admin-form__eyebrow">
                            {editingProductId ? "Editando producto" : "Nuevo producto"}
                        </span>
                        <h2 className="admin-form__title">
                            {editingProductId ? "Editar producto" : "Agregar producto"}
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmitForm, () => {
                        Swal.fire({
                            icon: "error",
                            title: "Formulario incompleto",
                            text: "Por favor completá todos los campos antes de guardar.",
                        })
                    })}>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="prod-name">Nombre del producto</label>
                                <input
                                    type="text"
                                    id="prod-name"
                                    {...register("name", { 
                                        required: "El nombre es obligatorio." , 
                                        minLength: {value:3, message: "El nombre del producto debe tener al menos 3 caracteres."},
                                        maxLength: {value:50, message: "El nombre del producto no puede tener mas de 50 caracteres."}})}
                                    placeholder="Ej: Sierra Negra"
                                />
                                
                                {errors.name && <p className="errors">{errors.name.message}</p>}

                            </div>
                            <div className="form-group">
                                <label htmlFor="prod-price">Precio</label>
                                <input
                                    type="number"
                                    id="prod-price"
                                    {...register("price", { required: true, valueAsNumber: true })}
                                    placeholder="Ej: 18500"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="prod-description">Descripción</label>
                            <textarea
                                id="prod-description"
                                {...register("description", { required: true })}
                                placeholder="Describí el producto..."
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="prod-category">Categoría</label>
                                <select id="prod-category" {...register("category", { required: true })}>
                                    <option value="">Seleccioná una categoría</option>
                                    {categories.map(category => (
                                        <option key={category.id} value={category.name}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="prod-image">Imagen</label>
                                <input
                                    type="file"
                                    id="prod-image"
                                    accept="image/png, image/jpeg, image/webp"
                                    {...register("image", {
                                        required: editingProductId ? false : "Elegí una imagen para el producto."
                                    })}
                                />
                                {editingProductId && (
                                    <p className="form-hint">Dejalo vacío para conservar la imagen actual.</p>
                                )}
                                {errors.image && <p className="errors">{errors.image.message}</p>}
                            </div>
                        </div>

                        <div className="form-divider" />

                        <div className="form-group">
                            <label htmlFor="prod-stock">Stock</label>
                            <input
                                type="number"
                                id="prod-stock"
                                min="0"
                                {...register("stock", {
                                    valueAsNumber: true,
                                    min: { value: 0, message: "El stock no puede ser negativo." }
                                })}
                                placeholder="Ej: 25"
                            />
                            {errors.stock && <p className="errors">{errors.stock.message}</p>}
                        </div>

                        <div className="form-actions">
                            <button disabled={!editingProductId && !isValid}
                                type="submit" className="btn-primary">
                                {editingProductId ? "Actualizar producto" : "Guardar producto"}
                            </button>
                            {editingProductId && (
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => { reset(); setEditingProductId(null) }}

                                >
                                    Cancelar edición
                                </button>
                            )}
                        </div>

                    </form>
                </div>
            </section>
        </>
    )
}

export default AdminProducts