'use client'
import { useEffect, useRef, useState } from 'react'
import { SlidersIcon, ChevronDownIcon } from '../ui/icons/LineIcons'

// Filtro por marca: desplegable accesible (Escape y click fuera lo cierran)
const ProductFilter = ({ brands, value, onChange }) => {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const choose = (brand) => {
    onChange(brand)
    setOpen(false)
  }

  return (
    <div className="productFilter" ref={rootRef}>
      <button
        type="button"
        ref={buttonRef}
        className={`filterButton${value ? ' isActive' : ''}`}
        aria-expanded={open}
        aria-controls="filter-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <SlidersIcon size={20} />
        <span>{value ? value : 'Filtrar'}</span>
        <ChevronDownIcon size={16} />
      </button>

      {open && (
        <div id="filter-panel" className="filterPanel">
          <p className="filterLabel">Marca</p>
          <ul className="filterList">
            <li>
              <button type="button" className={`filterOption${!value ? ' isSelected' : ''}`} onClick={() => choose('')}>
                Todas
              </button>
            </li>
            {brands.map((brand) => (
              <li key={brand}>
                <button
                  type="button"
                  className={`filterOption${value === brand ? ' isSelected' : ''}`}
                  onClick={() => choose(brand)}
                >
                  {brand}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ProductFilter
