import './styles/bloemen.section.css'
import Link from 'next/link'
import BloemenSlider from "../slider/BloemenSlider"
import { ArrowRightIcon } from '../ui/icons/LineIcons'

const BloemenSection = () => {
  return (
    <section className="mainBloemen" aria-labelledby="bloemen-title">
      <div className='bloemenInner'>
        <header className='firstTitleContainer'>
          <p className='eyebrow bloemenEyebrow'>Fertilizantes</p>
          <img src="/logobloemen-blanco.svg" alt="Bloemen" className='bloemenLogo' width={200} height={55} />
          <h2 id="bloemen-title" className='firstTitle'>Nutrición para una tierra más productiva</h2>
        </header>

        <div className='bloemenSliderBox'>
          <BloemenSlider />
        </div>

        <div className='seeProductsBtn'>
          <Link href='/productos/Fertilizantes' className='bloemenLink'>
            Explorar la línea
            <ArrowRightIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BloemenSection
