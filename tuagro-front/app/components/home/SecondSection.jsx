'use client'
import './styles/second.css'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { BagIcon, HeadsetIcon, GlobeIcon, TruckIcon } from '../ui/icons/LineIcons'

const SecondSection = () => {
  const reduceMotion = useReducedMotion()

  const reveal = (delay = 0) => (
    reduceMotion
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.5, ease: 'easeOut', delay },
      }
  )

  return (
    <section id='servicios' className='services' aria-labelledby='services-title'>
      <div className='servicesInner'>
        <motion.div className='servicesMedia' aria-hidden='true' {...reveal(0)}>
          <img
            src='/redesign/cat-servicios.webp'
            alt=''
            width={1080}
            height={565}
            loading='lazy'
            decoding='async'
            className='servicesImg'
          />
        </motion.div>

        <div className='servicesText'>
          <p className='eyebrow servicesEyebrow'>Servicios</p>
          <h2 id='services-title' className='servicesTitle'>Te acompañamos en cada campaña</h2>

          <ul className='servicesList'>
            <motion.li className='servicesItem' {...reveal(0.05)}>
              <span className='servicesIcon servicesIcon--bag'><BagIcon size={26} /></span>
              <div>
                <h3 className='servicesItemTitle'>Venta de insumos</h3>
                <p className='servicesItemText'>Agroquímicos, fertilizantes y bioestimulantes para tu producción.</p>
              </div>
            </motion.li>

            <motion.li className='servicesItem' {...reveal(0.1)}>
              <span className='servicesIcon servicesIcon--headset'><HeadsetIcon size={26} /></span>
              <div>
                {/* A confirmar con el cliente: "Asesoramiento técnico sin costo" ya está en el sitio; confirmar que sigue vigente */}
                <h3 className='servicesItemTitle'>Asesoramiento técnico sin costo</h3>
                <p className='servicesItemText'>Te ayudamos a elegir el producto para cada cultivo y cada etapa.</p>
              </div>
            </motion.li>

            <motion.li className='servicesItem' {...reveal(0.15)}>
              <span className='servicesIcon servicesIcon--globe'><GlobeIcon size={26} /></span>
              <div>
                <h3 className='servicesItemTitle'>Gestión de comercio exterior</h3>
                <p className='servicesItemText'>Compra y venta de insumos y granos, con la gestión de comercio exterior.</p>
              </div>
            </motion.li>

            <motion.li className='servicesItem' {...reveal(0.2)}>
              <span className='servicesIcon servicesIcon--truck'><TruckIcon size={26} /></span>
              <div>
                {/* A confirmar con el cliente: "Entrega y logística regional": si entrega, y en qué zonas */}
                <h3 className='servicesItemTitle'>Entrega y logística regional</h3>
                <p className='servicesItemText'>Coordinamos la entrega de tu pedido.</p>
              </div>
            </motion.li>
          </ul>

          <Link href='/contacto' className='btn btnSecondaryDark servicesCta'>Contactanos</Link>
        </div>
      </div>
    </section>
  )
}

export default SecondSection
