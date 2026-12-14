import Link from 'next/link'
import { contact } from '../links/links'
import { ArrowRightIcon, CheckLineIcon, WhatsappIcon } from '../ui/icons/LineIcons'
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
          <p className="eyebrow heroEyebrow">Insumos y servicios para el agro</p>
          <h1 id="hero-title" className="heroTitle">
            Insumos para tu campo, con asesoramiento técnico
          </h1>
          <p className="heroLead">
            Agroquímicos, fertilizantes y servicios para tu producción. Contanos qué cultivo tenés y te ayudamos a elegir.
          </p>

          <div className="heroActions">
            <Link href="/productos" className="btn btnPrimary">
              Ver catálogo
              <ArrowRightIcon size={18} />
            </Link>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnSecondary"
            >
              <WhatsappIcon size={20} />
              Consultá por WhatsApp
            </a>
          </div>

          <ul className="heroTrust">
            <li>
              {/* A confirmar con el cliente: "Asesoramiento técnico sin costo" ya está en el sitio; confirmar que sigue vigente */}
              <CheckLineIcon size={18} />
              Asesoramiento técnico sin costo
            </li>
            <li>
              {/* A confirmar con el cliente: "Productos con garantía": qué garantía y quién responde */}
              <CheckLineIcon size={18} />
              Productos con garantía
            </li>
            <li>
              {/* A confirmar con el cliente: "Entrega y logística regional": si entrega, y en qué zonas */}
              <CheckLineIcon size={18} />
              Entrega y logística regional
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
