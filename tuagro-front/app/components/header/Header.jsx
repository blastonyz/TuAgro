import NavBar from '../navbar/NavBar';
import './header.css'

// Una sola barra oscura y sticky: reemplaza la franja de contacto y la barra blanca.
const Header = () => {
    return (
        <header className='siteHeader'>
            <NavBar />
        </header>
    )
}

export default Header
