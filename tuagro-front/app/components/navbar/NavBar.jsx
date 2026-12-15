'use client'
import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useCartContext } from "../context/CartContext"
import { useCategoriesContext } from "../context/CategoriesContext"
import { useAuthContext } from "../context/AuthContext"
import { links, contact } from "../links/links"
import {
  UserIcon,
  BagIcon,
  PhoneLineIcon,
  WhatsappIcon,
  ChevronDownIcon,
  MenuLineIcon,
  CloseLineIcon,
} from "../ui/icons/LineIcons"
import './navbar.css'

const MOBILE_QUERY = '(max-width: 919px)'

const NavBar = () => {
  const { cart } = useCartContext()
  const categoriesContext = useCategoriesContext()
  const authContext = useAuthContext()
  const pathname = usePathname()

  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  const menuButtonRef = useRef(null)
  const productsButtonRef = useRef(null)
  const productsItemRef = useRef(null)

  const categories = Array.isArray(categoriesContext?.categories) ? categoriesContext.categories : []
  const cartCount = Array.isArray(cart) ? cart.length : 0
  const isLogged = Boolean(authContext?.user?.email)
  const accountLabel = isLogged ? 'Mi cuenta' : 'Iniciar sesión'

  const closeAll = useCallback(() => {
    setMenuOpen(false)
    setProductsOpen(false)
  }, [])

  // Al cambiar de ruta se cierra todo
  useEffect(() => {
    closeAll()
  }, [pathname, closeAll])

  // Escape cierra el desplegable o el menú y devuelve el foco al botón que lo abrió
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (productsOpen) {
        setProductsOpen(false)
        productsButtonRef.current?.focus()
      } else if (menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [productsOpen, menuOpen])

  // Click fuera del desplegable de productos (desktop)
  useEffect(() => {
    if (!productsOpen) return
    const onPointerDown = (event) => {
      if (productsItemRef.current && !productsItemRef.current.contains(event.target)) {
        setProductsOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [productsOpen])

  // Si se agranda la ventana por encima del corte mobile, el menú hamburguesa se cierra
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY)
    const onChange = (event) => {
      if (!event.matches) setMenuOpen(false)
    }
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const onProductsBlur = (event) => {
    // En desktop, si el foco sale del desplegable, se cierra
    if (window.matchMedia(MOBILE_QUERY).matches) return
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setProductsOpen(false)
    }
  }

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#')) return false
    return pathname === href || pathname?.startsWith(`${href}/`)
  }

  return (
    <nav className="navbar" aria-label="Principal">
      <div className="navInner">
        <Link href="/" className="navLogo" aria-label="TuAgro, ir al inicio">
          <Image
            src="/logo-tu-agro-blanco.webp"
            width={190}
            height={60}
            alt=""
            priority
            className="navLogoImg"
          />
        </Link>

        {/* Va antes del menú en el DOM para que el Tab entre al menú abierto; se ubica a la derecha con CSS */}
        <button
          type="button"
          ref={menuButtonRef}
          className="navToggle"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseLineIcon size={26} /> : <MenuLineIcon size={26} />}
        </button>

        <div id="nav-menu" className={`navMenu${menuOpen ? ' navMenuOpen' : ''}`}>
          <ul className="navLinks">
            {links.map((link) => {
              if (link.hasCategories) {
                const active = isActive(link.href)
                return (
                  <li
                    key={link.label}
                    className={`navItem navItemDropdown${productsOpen ? ' isOpen' : ''}`}
                    ref={productsItemRef}
                    onBlur={onProductsBlur}
                  >
                    <button
                      type="button"
                      ref={productsButtonRef}
                      className={`navLink navDropdownToggle${active ? ' isActive' : ''}`}
                      aria-expanded={productsOpen}
                      aria-controls="nav-categories"
                      onClick={() => setProductsOpen((open) => !open)}
                    >
                      {link.label}
                      <ChevronDownIcon size={16} />
                    </button>
                    <ul id="nav-categories" className="navDropdown" hidden={!productsOpen}>
                      <li>
                        <Link href={link.href} className="navDropdownLink navDropdownAll" onClick={closeAll}>
                          Ver catálogo completo
                        </Link>
                      </li>
                      {categories.map((cat) => (
                        <li key={cat._id ?? cat.title}>
                          <Link
                            href={`/productos/${cat.title}`}
                            className="navDropdownLink"
                            onClick={closeAll}
                          >
                            {cat.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              }

              const active = isActive(link.href)
              return (
                <li key={link.label} className="navItem">
                  <Link
                    href={link.href}
                    className={`navLink${active ? ' isActive' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeAll}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Solo en el menú mobile: lo que en desktop vive a la derecha de la barra */}
          <div className="navMenuExtras">
            <Link href="/auth" className="navMenuExtra" onClick={closeAll}>
              <UserIcon size={20} />
              {accountLabel}
            </Link>
            <a href={contact.phoneHref} className="navMenuExtra">
              <PhoneLineIcon size={20} />
              {contact.phoneDisplay}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnWhatsapp navMenuWhatsapp"
            >
              <WhatsappIcon size={20} />
              Consultá por WhatsApp
            </a>
          </div>
        </div>

        <div className="navActions">
          <a href={contact.phoneHref} className="navAction navPhone" aria-label={`Llamar al ${contact.phoneDisplay}`}>
            <PhoneLineIcon size={20} />
            <span className="navActionText" aria-hidden="true">{contact.phoneDisplay}</span>
          </a>

          <Link
            href="/auth"
            className={`navAction navIconOnly navAccount${isActive('/auth') ? ' isActive' : ''}`}
            aria-label={accountLabel}
          >
            <UserIcon size={22} />
          </Link>

          <Link
            href="/carrito"
            className={`navAction navIconOnly navCart${isActive('/carrito') ? ' isActive' : ''}`}
            aria-label={cartCount > 0 ? `Carrito, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}` : 'Carrito vacío'}
          >
            <BagIcon size={22} />
            {cartCount > 0 && <span className="navBadge" aria-hidden="true">{cartCount}</span>}
          </Link>

          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btnWhatsapp navWhatsapp"
            aria-label="Consultá por WhatsApp (se abre en una pestaña nueva)"
          >
            <WhatsappIcon size={20} />
            <span className="navActionText" aria-hidden="true">Consultá por WhatsApp</span>
          </a>

        </div>
      </div>

      {menuOpen && <div className="navBackdrop" aria-hidden="true" onClick={closeAll}></div>}
    </nav>
  )
}

export default NavBar
