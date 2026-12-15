'use client'
import { useState, useEffect, useLayoutEffect, useMemo } from "react"
import ProductsCards from "./ProductsCards"
import ProductFilter from "./ProductFilter"
import SearchBar from "../search/SearchBar"
import './category.products.css'

const norm = (text = '') =>
    text.toString().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const CategoryProducts = ({ category }) => {

    useLayoutEffect(() => {
        window.scrollTo({ top: 0 });
    }, [category]);

    const [allProducts, setAllProducts] = useState([])
    const [term, setTerm] = useState('')
    const [brand, setBrand] = useState('')
    const [status, setStatus] = useState('loading')

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            setStatus('loading')
            setTerm('')
            setBrand('')
            const endpoint = (category === "all") ? "/api/products" : `/api/products/${category}`
            try {
                const response = await fetch(endpoint, { cache: "no-store" });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setAllProducts(Array.isArray(data) ? data : [])
                setStatus('ready')
            } catch (error) {
                console.warn("No se pudieron cargar los productos:", error.message);
                setStatus('error')
            }
        }
        fetchCategoryProducts()
    }, [category])

    const brands = useMemo(
        () => [...new Set(allProducts.map((p) => p.brand).filter(Boolean))].sort(),
        [allProducts]
    )

    const filtered = useMemo(() => {
        const q = norm(term.trim())
        return allProducts.filter((p) =>
            (!brand || p.brand === brand) &&
            (!q || [p.title, p.brand, p.category].some((field) => norm(field).includes(q)))
        )
    }, [allProducts, term, brand])

    const isAll = category === 'all'
    const title = isAll ? 'Productos' : decodeURIComponent(category)

    return (
        <div className="mainProducts">
            <header className="catHead">
                <img src="/redesign/paisaje-categoria.png" alt="" aria-hidden="true" className="catScene catSceneLeft" />
                <img src="/redesign/paisaje-categoria.png" alt="" aria-hidden="true" className="catScene catSceneRight" />
                <p className="eyebrow catEyebrow">{isAll ? 'Catálogo' : 'Categoría'}</p>
                <h1 className="catTitle">{title}</h1>
            </header>

            <div className="catTools">
                <SearchBar onSearch={setTerm} />
                <ProductFilter brands={brands} value={brand} onChange={setBrand} />
            </div>

            {status === 'ready' && (
                <p className="catCount" aria-live="polite">
                    {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
                </p>
            )}

            <ProductsCards products={filtered} status={status} />
        </div>
    )
}

export default CategoryProducts
