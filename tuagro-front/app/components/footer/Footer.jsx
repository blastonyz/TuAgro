import Link from 'next/link'
import './footer.css'
import { links, contact } from '../links/links'
import {
  InstagramLineIcon,
  MailLineIcon,
  PhoneLineIcon,
  WhatsappIcon,
} from '../ui/icons/LineIcons'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="mainFooter">
      <div className="footerInner">
        <div className="footerBrand">
          <img
            src="/logo-tu-agro-blanco.webp"
            alt="TuAgro Servicios e Insumos"
            width={190}
            height={60}
            className="footerLogo"
          />
          <p className="footerTagline">
            Insumos y servicios para el agro. Consultanos por WhatsApp y te ayudamos a elegir.
          </p>
          <div className="footerSocials">
            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footerSocial"
              aria-label="Instagram de TuAgro (se abre en una pestaña nueva)"
            >
              <InstagramLineIcon size={20} />
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footerSocial"
              aria-label="WhatsApp de TuAgro (se abre en una pestaña nueva)"
            >
              <WhatsappIcon size={20} />
            </a>
          </div>
        </div>

        <nav className="footerCol" aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title" className="footerTitle">Navegación</h2>
          <ul className="footerList">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="footerLink">{link.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/auth" className="footerLink">Mi cuenta</Link>
            </li>
          </ul>
        </nav>

        <div className="footerCol">
          <h2 className="footerTitle">Contacto</h2>
          <ul className="footerList">
            <li>
              <a href={contact.phoneHref} className="footerLink footerContact">
                <PhoneLineIcon size={18} />
                {contact.phoneDisplay}
              </a>
            </li>
            {contact.mails.map((mail) => (
              <li key={mail}>
                <a href={`mailto:${mail}`} className="footerLink footerContact">
                  <MailLineIcon size={18} />
                  <span className="footerMail">{mail}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footerBottom">
        <p>© {year} TuAgro. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
