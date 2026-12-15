import Link from "next/link";
import { CldImage } from "next-cloudinary";
import { LeafIcon, ArrowRightIcon, BagIcon } from "../ui/icons/LineIcons";
import './products.cards.css'

const ProductsCards = ({ products, status = 'ready' }) => {
  if (status === 'loading') {
    return (
      <ul className="productsList" aria-busy="true">
        {[0, 1, 2].map((n) => <li key={n} className="productCard productSkeleton" />)}
      </ul>
    )
  }

  if (status === 'error') {
    return <p className="productsEmpty">No pudimos cargar los productos. Probá de nuevo en unos minutos o escribinos por WhatsApp.</p>
  }

  if (products.length === 0) {
    return <p className="productsEmpty">No encontramos productos con esa búsqueda.</p>
  }

  return (
    <ul className="productsList">
      {products.map((prods) => {
        const sizes = Array.isArray(prods.size) ? prods.size : []
        const href = `/producto/${prods._id}`
        return (
          <li key={prods._id} className="productCard">
            <div className="productMedia">
              {prods.brand ? (
                <span className="productBadge">
                  <LeafIcon size={14} />
                  {prods.brand}
                </span>
              ) : null}
              {prods.image ? (
                <CldImage
                  width="320"
                  height="320"
                  src={prods.image}
                  alt={prods.title}
                  sizes="(max-width: 700px) 90vw, 320px"
                  className="pcImage"
                />
              ) : null}
            </div>

            <div className="productBody">
              <h3 className="productName">{prods.title}</h3>
              <p className="productCategory">{prods.category}</p>

              {sizes.length > 0 && (
                <ul className="pcSizes" aria-label="Presentaciones">
                  {sizes.map((s, i) => (
                    <li key={i} className={`pcSize${i === 0 ? ' isFirst' : ''}`}>{s} lts</li>
                  ))}
                </ul>
              )}

              <div className="productActions">
                <Link href={href} className="productMore">
                  Ver más
                  <ArrowRightIcon size={18} />
                </Link>
                <Link href={href} className="productCart" aria-label={`Elegir presentación y agregar ${prods.title} al carrito`}>
                  <BagIcon size={22} />
                </Link>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ProductsCards;
