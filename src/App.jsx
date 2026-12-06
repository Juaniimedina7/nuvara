import { useEffect } from 'react'
import Home from './Home.jsx'
import Productos from './Productos.jsx'

const nav = [
  ['Inicio', '/'],
  ['Especialidades', '/#especialidades'],
  ['Productos', '/productos'],
  ['Nosotros', '/#nosotros'],
  ['Preguntas frecuentes', '/#preguntas'],
]

// ponytail: pathname switch + vercel.json rewrite; add react-router if pages grow past a handful
export default function App() {
  const page = location.pathname.startsWith('/productos') ? 'productos' : 'inicio'

  // Adds .in to .reveal/.stagger blocks the first time they scroll into view.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.reveal, .stagger').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      <div className="announce">PRÓXIMAMENTE&nbsp;&nbsp;·&nbsp;&nbsp;Un nuevo espacio para tu piel y tu bienestar</div>
      <header className="nav">
        <a href="/" aria-label="NÜVARA inicio">
          <img src="/img/logo.png" alt="NÜVARA" width="94" height="94" />
        </a>
        <nav className="menu">
          {nav.map(([label, href]) => (
            <a key={label} href={href} className={label.toLowerCase() === page ? 'active' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn" href="/#contacto">
          Consultá por la apertura <span className="arrow">↗</span>
        </a>
      </header>
      <main>{page === 'productos' ? <Productos /> : <Home />}</main>
      <footer className="footer">
        <div className="footer-top">
          <div>
            <p className="footer-brand">NÜVARA</p>
            <p className="footer-by">by FLORENCIA BEUNZA</p>
          </div>
          <p>Dermatología &amp; estética<br />Ciencia y cuidado para tu piel.</p>
          <p className="small">PRÓXIMA APERTURA<br />Ubicación y horarios: próximamente.</p>
        </div>
        <div className="footer-bottom">
          <span>© NÜVARA · Dermatología &amp; estética</span>
          <span>Cada piel requiere una evaluación profesional individual.</span>
        </div>
      </footer>
    </>
  )
}

