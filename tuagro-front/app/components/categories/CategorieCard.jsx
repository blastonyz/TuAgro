'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useCategoriesContext } from '../context/CategoriesContext'
import CategorieCardItem from './CategorieCardItem'
import { ArrowLeftIcon, ArrowRightIcon } from '../ui/icons/LineIcons'

// Carrusel con scroll-snap nativo: 4 visibles en desktop, 2 en mobile (ver fourth.css)
const CategorieCard = () => {
  const { loading, categories, error, retry } = useCategoriesContext();
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(true)

  const list = Array.isArray(categories) ? categories : []

  const updateEdges = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    setAtStart(track.scrollLeft <= 2)
    setAtEnd(track.scrollLeft >= max - 2)
  }, [])

  useEffect(() => {
    updateEdges()
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(track)
    return () => observer.disconnect()
  }, [updateEdges, list.length])

  const scrollByPage = (direction) => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }

  if (loading) {
    return (
      <div className="featuredTrack featuredTrackLoading" aria-busy="true">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="featuredSlide">
            <div className="featuredSkeleton"></div>
          </div>
        ))}
        <span className="srOnly">Cargando categorías…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="featuredEmpty" role="alert">
        <p>{error}</p>
        <button type="button" className="btn btnSecondary" onClick={retry}>Reintentar</button>
      </div>
    )
  }

  if (list.length === 0) {
    return <p className="featuredEmpty">Todavía no hay categorías cargadas.</p>
  }

  return (
    <div className="featuredCarousel">
      <ul
        id="featured-track"
        ref={trackRef}
        className="featuredTrack"
        onScroll={updateEdges}
        tabIndex={0}
        aria-label="Categorías destacadas"
      >
        {list.map((cat) => (
          <CategorieCardItem key={cat._id ?? cat.title} cat={cat} />
        ))}
      </ul>

      <div className="featuredControls">
        <button
          type="button"
          className="featuredArrow"
          onClick={() => scrollByPage(-1)}
          disabled={atStart}
          aria-controls="featured-track"
          aria-label="Ver categorías anteriores"
        >
          <ArrowLeftIcon size={20} />
        </button>
        <button
          type="button"
          className="featuredArrow"
          onClick={() => scrollByPage(1)}
          disabled={atEnd}
          aria-controls="featured-track"
          aria-label="Ver más categorías"
        >
          <ArrowRightIcon size={20} />
        </button>
      </div>
    </div>
  );
}

export default CategorieCard
