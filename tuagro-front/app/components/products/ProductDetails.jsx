'use client'
import { useState } from "react"
import Link from "next/link"
import './product.details.css'
import AddCart from "../addcart/AddCart"
import ProductGallery from "./ProductGallery"
import { LeafIcon, FlaskIcon, CheckLineIcon } from "../ui/icons/LineIcons"

const ProductDetails = ({ productSelected }) => {
  const p = productSelected || {}
  const sizes = Array.isArray(p.size) ? p.size : []
  const [sizeIdx, setSizeIdx] = useState(0)
  const selectedSize = sizes[sizeIdx]

  // Lo que ya trae el fetch del producto: `images` si existe, si no la imagen única.
  const images = Array.isArray(p.images) && p.images.length ? p.images : (p.image ? [p.image] : [])

  const category = p.category

  if (!p._id && !p.title) {
    return <div className="productDetailsMain"><div className="detailsSkeleton" aria-busy="true" /></div>
  }

  return (
    <>
    <div className="productDetailsMain">
      <div className="detailsGrid">
        <ProductGallery images={images} title={p.title} />

        <div className="infoWrapper">
          <nav className="breadcrumb" aria-label="Ruta">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">›</span>
            <Link href="/productos">Productos</Link>
            {category ? (<>
              <span aria-hidden="true">›</span>
              <Link href={`/productos/${encodeURIComponent(category)}`}>{category}</Link>
            </>) : null}
            <span aria-hidden="true">›</span>
            <span aria-current="page">{p.title}</span>
          </nav>

          <h1 className="productTitle">{p.title}</h1>

          <div className="productChips">
            {p.brand ? <span className="chip chipBrand"><LeafIcon size={18} />{p.brand}</span> : null}
            {category ? <span className="chip"><FlaskIcon size={18} />{category}</span> : null}
          </div>

          <div className="descriptionBlock">
            <h2>Descripción</h2>
            {p.shortDescription ? <p>{p.shortDescription}</p> : null}
            {p.longDescription ? <p>{p.longDescription}</p> : null}
          </div>

          {sizes.length > 0 && (
            <div className="presentationsBlock">
              <h2>Presentaciones</h2>
              <div className="pills" role="radiogroup" aria-label="Presentación">
                {sizes.map((pres, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={idx === sizeIdx}
                    className={`pill${idx === sizeIdx ? ' isSelected' : ''}`}
                    onClick={() => setSizeIdx(idx)}
                  >
                    {pres} lts
                    {idx === sizeIdx ? <CheckLineIcon size={18} /> : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="buyBlock">
            <AddCart item={{ ...p, selectedSize }} />
          </div>
        </div>
      </div>
    </div>
    <div className="detailsScene" aria-hidden="true">
      <img src="/redesign/paisaje-categoria.png" alt="" />
    </div>
    </>
  )
}

export default ProductDetails
