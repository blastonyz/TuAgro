'use client'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { contact } from '../links/links'
import { WhatsappIcon } from '../ui/icons/LineIcons'
import './styles/third.section.css'

/*
  Fondo fijo sin background-attachment (iOS no lo soporta y la barra de direcciones
  cambia el alto del viewport): la sección recorta con clip-path y un hijo decorativo
  position: fixed, de alto 100lvh, lleva la imagen. Mismo resultado en mobile y desktop.
*/
const ThirdSection = () => {
  const reduceMotion = useReducedMotion()

  const reveal = (delay = 0) => (
    reduceMotion
      ? {}
      : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.6, ease: 'easeOut', delay },
      }
  )

  return (
    <section className='adviceSection' aria-labelledby='advice-title'>
      <div className='adviceBg' aria-hidden='true'></div>

      <div className='adviceInner'>
        <motion.p className='eyebrow adviceEyebrow' {...reveal(0)}>
          Asesoramiento
        </motion.p>

        <motion.h2 id='advice-title' className='adviceTitle' {...reveal(0.08)}>
          ¿Buscás un producto para tu cultivo?
        </motion.h2>

        <motion.p className='adviceText' {...reveal(0.16)}>
          {/* A confirmar con el cliente: "Asesoramiento técnico sin costo" ya está en el sitio; confirmar que sigue vigente */}
          Asesoramiento técnico sin costo. Contanos qué necesitás y te ayudamos a elegir.
        </motion.p>

        <motion.div className='adviceActions' {...reveal(0.24)}>
          <a
            href={contact.whatsappHref}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btnPrimary'
          >
            <WhatsappIcon size={20} />
            Consultá por WhatsApp
          </a>
          <Link href='/contacto' className='btn btnSecondary'>
            Escribinos
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ThirdSection
