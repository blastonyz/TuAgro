import Link from 'next/link'
import { ArrowRightIcon, BagIcon, LeafIcon, TruckIcon, HeadsetIcon } from '../ui/icons/LineIcons'
import './styles/hero.css'

const Hero = () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Corte de arte en 720 px: una sola descarga según el ancho */}
      <picture className="heroMedia">
        <source media="(max-width: 720px)" srcSet="/redesign/hero-mobile.webp" width={1152} height={2048} />
        <img
          src="/redesign/hero-desktop.webp"
          width={2048}
          height={1152}
          alt=""
          className="heroImg"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="heroShade" aria-hidden="true"></div>

      <div className="heroInner">
        <div className="heroContent">
          <p className="eyebrow heroEyebrow">Insumos agropecuarios</p>
          <h1 id="hero-title" className="heroTitle">
            Los mejores insumos para el <span className="heroAccent">AGRO</span>
          </h1>
          <p className="heroTags">Agroquímicos · Fertilizantes · Semillas · Asesoramiento</p>
          <p className="heroLead">
            Productos de calidad y acompañamiento profesional para potenciar tu producción.
          </p>

          <div className="heroActions">
            <Link href="/productos" className="btn btnPrimary">
              <BagIcon size={20} />
              Ver catálogo
            </Link>
            <Link href="/#servicios" className="btn btnSecondary">
              Nuestros servicios
              <ArrowRightIcon size={18} />
            </Link>
          </div>

          {/* A confirmar con el cliente antes de publicar: garantía, entrega/zonas y "sin costo" */}
          <ul className="heroTrust">
            <li><LeafIcon size={28} /><span>Productos<br />con garantía</span></li>
            <li><TruckIcon size={28} /><span>Entrega y<br />logística regional</span></li>
            <li><HeadsetIcon size={28} /><span>Asesoramiento<br />técnico sin costo</span></li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
