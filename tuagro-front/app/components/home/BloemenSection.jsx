import './styles/bloemen.section.css'
import Link from 'next/link'
import BloemenSlider from "../slider/BloemenSlider"
import { ArrowRightIcon } from '../ui/icons/LineIcons'

const BloemenSection = () => {
  return (
    <section className="mainBloemen" aria-labelledby="bloemen-title">
      <div className='bloemenInner'>
        <header className='firstTitleContainer'>
          <div>
            <p className='eyebrow bloemenEyebrow'>Fertilizantes</p>
            <h2 id="bloemen-title" className='firstTitle'>Línea Bloemen</h2>
          </div>
          <img src="/logobloemen-1.svg" alt="Bloemen" className='bloemenLogo' width={200} height={55} />
        </header>

        <BloemenSlider />

        <div className='seeProductsBtn'>
          <Link href='/productos' className='btn btnPrimary'>
            Ver productos
            <ArrowRightIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BloemenSection
