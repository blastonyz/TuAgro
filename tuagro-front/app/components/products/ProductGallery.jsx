'use client'
import { useCallback, useEffect, useState } from 'react'
import { CldImage } from 'next-cloudinary'
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, CloseLineIcon, SearchIcon } from '../ui/icons/LineIcons'
import './product.gallery.css'

// Galería del detalle: miniaturas + imagen principal + zoom.
// Recibe lo que ya trajo el fetch del producto: usa `images` si existe y, si no, la `image` única.
const ProductGallery = ({ images = [], title = '' }) => {
  const list = images.filter(Boolean)
  const [current, setCurrent] = useState(0)
  const [zoom, setZoom] = useState(false)

  const total = list.length
  const go = useCallback((delta) => setCurrent((i) => (i + delta + total) % total), [total])

  useEffect(() => { setCurrent(0) }, [list[0]])

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => {
      if (e.key === 'Escape') setZoom(false)
      if (e.key === 'ArrowRight' && total > 1) go(1)
      if (e.key === 'ArrowLeft' && total > 1) go(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [zoom, total, go])

  if (total === 0) return <div className="galleryEmpty" aria-hidden="true" />

  return (
    <div className="gallery">
      {total > 1 && (
        <div className="galleryThumbs" role="tablist" aria-label="Imágenes del producto">
          <button type="button" className="galleryNav galleryNavPrev" onClick={() => go(-1)} aria-label="Imagen anterior">
            <span className="galleryChevron galleryChevronUp"><ChevronDownIcon size={18} /></span>
          </button>
          <ul className="galleryThumbList">
            {list.map((src, i) => (
              <li key={src + i}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Ver imagen ${i + 1} de ${total}`}
                  className={`galleryThumb${i === current ? ' isActive' : ''}`}
                  onClick={() => setCurrent(i)}
                >
                  <CldImage width="120" height="120" src={src} alt="" sizes="80px" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="galleryNav galleryNavNext" onClick={() => go(1)} aria-label="Imagen siguiente">
            <span className="galleryChevron"><ChevronDownIcon size={18} /></span>
          </button>
        </div>
      )}

      <div className="galleryStage">
        <CldImage
          key={list[current]}
          width="640"
          height="640"
          priority
          src={list[current]}
          alt={title}
          sizes="(max-width: 900px) 90vw, 560px"
          className="galleryMain"
        />
        <button type="button" className="galleryZoom" onClick={() => setZoom(true)} aria-label="Ampliar imagen">
          <SearchIcon size={20} />
        </button>
      </div>

      {zoom && (
        <div className="galleryLightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setZoom(false)}>
          <button type="button" className="galleryClose" onClick={() => setZoom(false)} aria-label="Cerrar">
            <CloseLineIcon size={22} />
          </button>
          {total > 1 && (
            <button type="button" className="galleryLbNav galleryLbPrev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Imagen anterior">
              <ArrowLeftIcon size={22} />
            </button>
          )}
          <div className="galleryLbImage" onClick={(e) => e.stopPropagation()}>
            <CldImage width="1200" height="1200" src={list[current]} alt={title} sizes="90vw" />
          </div>
          {total > 1 && (
            <button type="button" className="galleryLbNav galleryLbNext" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Imagen siguiente">
              <ArrowRightIcon size={22} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
