import './form.css'
import Image from 'next/image'

const FormContainer = ({children}) => {
  return (
    <div className="formContainer">
        <Image
        src="/logo-tu-agro-blanco.webp"
        alt="TuAgro"
        width={190}
        height={60}
        className='mainLogo'
        />
        <form className="genericForm">
            {children}
        </form>
    </div>
  )
}

export default FormContainer
