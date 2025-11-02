import '../styles/navbar.css'
import Logo from '../styles/logoOr.png'
import Logo2 from '../styles/Logo2.png'
import { useState  , useEffect} from 'react'


export default function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1000);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1000);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

    const scrollToSection = (sectionId) => {
        const e = document.getElementById(sectionId);
        if (e) {
            e.scrollIntoView({ behavior: 'smooth' });
        }
        setMenuOpen(false);
    };

    return(
        <header className='nav'>
            <div className='logo'>
                <img className='logoo' src={isMobile ? Logo2 : Logo} />
            </div>
            <button className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </button>
            {menuOpen && <div className='backdrop' onClick={() => setMenuOpen(false)}></div>}
            <div className={`links ${menuOpen ? 'open' : ''}`}>
                <ul>
                    <li onClick={() => scrollToSection('accueil')}>Accueil </li>
                    <li onClick={() => scrollToSection('faq')}>FAQ</li>
                    <li onClick={() => scrollToSection('inscription')}>Inscription</li>
                    <li onClick={() => scrollToSection('teaser')}>Teaser</li>
                    <li onClick={() => scrollToSection('contacts')}>Nos Contacts</li>
                </ul>
            </div>
        </header>
    )
}