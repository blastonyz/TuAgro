'use client'
import Link from 'next/link'
import { useCategoriesContext } from '../context/CategoriesContext'
import { ArrowRightIcon, FlaskIcon, SproutIcon, GearIcon } from '../ui/icons/LineIcons'
import './styles/lines.css'

const normalize = (text = '') =>
  text.toString().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const LINES = [
  {
    key: 'agroquimicos',
    title: 'Agroquímicos',
    text: 'Protección y sanidad de tus cultivos',
    Icon: FlaskIcon,
    image: '/redesign/cat-agroquimicos.webp',
    match: 'agroquim',
    /* A confirmar con el cliente: venta online de agroquímicos (condiciones de venta y director técnico) */
    cta: 'Ver productos',
    tone: 'dark',
  },
  {
    key: 'fertilizantes',
    title: 'Fertilizantes',
    text: 'Nutrición para mayor rendimiento',
    Icon: SproutIcon,
    image: '/redesign/cat-fertilizantes.webp',
    match: 'fertiliz',
    cta: 'Ver productos',
    tone: 'cream',
  },
  {
    key: 'semillas',
    /* A confirmar con el cliente: "Semillas": si las vende; no vi la categoría en el código */
    title: 'Semillas',
    text: 'Genética y calidad para tu producción',
    Icon: SproutIcon,
    image: '/redesign/cat-semillas.webp',
    // Mientras no exista la categoría, la tarjeta va a Contacto
    href: '/contacto',
    cta: 'Consultar',
    tone: 'dark',
  },
  {
    key: 'servicios',
    title: 'Servicios',
    text: 'Asesoramiento, manejo y soluciones a medida',
    Icon: GearIcon,
    image: '/redesign/cat-servicios.webp',
    href: '/#servicios',
    cta: 'Ver servicios',
    tone: 'cream',
  },
]

const LinesSection = () => {
  const { categories } = useCategoriesContext() ?? {}
  const list = Array.isArray(categories) ? categories : []

  // Busca la categoría real del back para armar el enlace; si no aparece, va al catálogo
  const hrefFor = (line) => {
    if (line.href) return line.href
    const found = list.find((cat) => normalize(cat?.title).includes(line.match))
    return found ? `/productos/${found.title}` : '/productos'
  }

  return (
    <section className="lines" aria-labelledby="lines-title">
      <div className="linesInner">
        <h2 id="lines-title" className="linesHead eyebrow">Nuestras líneas</h2>

        <ul className="linesGrid">
          {LINES.map((line) => (
            <li key={line.key} className={`lineCard lineCard--${line.tone}`}>
              <Link href={hrefFor(line)} className="lineLink">
                <span className="lineMedia" aria-hidden="true">
                  <img src={line.image} alt="" loading="lazy" decoding="async" className="lineImg" />
                </span>
                <div className="lineBody">
                  <span className="lineIcon"><line.Icon size={22} /></span>
                  <h3 className="lineTitle">{line.title}</h3>
                  <span className="lineText">{line.text}</span>
                </div>
                <span className="lineCta" title={line.cta}>
                  <ArrowRightIcon size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default LinesSection
