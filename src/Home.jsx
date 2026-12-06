import { useState } from 'react'
import { products, price, ProductCard } from './shop.jsx'

const specialties = [
  ['Dermatología clínica', 'dermatologia', 'El primer paso es conocer tu piel. Evaluación, prevención y orientación para acompañar su salud.'],
  ['Estética facial', 'estetica', 'Realzar lo que te hace única. Un abordaje personalizado que prioriza la armonía y la naturalidad.'],
  ['Cuidado de la piel', 'cuidado', 'Pequeños hábitos, un cuidado constante. Orientación para encontrar una rutina acorde a las necesidades de tu piel.'],
]

const steps = [
  ['Te escuchamos', 'Nos contás qué te preocupa, qué buscás y cómo es tu rutina de cuidado.'],
  ['Conocemos tu piel', 'Una evaluación personalizada nos ayuda a comprender sus necesidades.'],
  ['Te acompañamos', 'Definimos una propuesta de cuidado y los próximos pasos, junto a vos.'],
]

// Only the first answer comes from the design; the rest are drafts to confirm with NÜVARA.
const faqs = [
  ['¿Cuándo abre NÜVARA?', 'Estamos preparando nuestro espacio. Podés dejarnos tu contacto para recibir novedades sobre la apertura y el inicio de la atención.'],
  ['¿Cómo voy a poder solicitar un turno?', 'Vamos a habilitar la solicitud de turnos cuando abramos. Dejanos tu contacto y te avisamos apenas esté disponible.'],
  ['¿Necesito una evaluación antes de un tratamiento?', 'Cada piel requiere una evaluación profesional individual. En tu primera visita conocemos tu piel para definir juntos la mejor propuesta.'],
  ['¿Dónde va a estar el centro?', 'Estamos ultimando los detalles. Muy pronto vamos a compartir la ubicación y los horarios.'],
]

const PER_PAGE = 3
const pages = Math.ceil(products.length / PER_PAGE)
const pad = (n) => String(n).padStart(2, '0')

export default function Home() {
  const [page, setPage] = useState(0)
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <p className="eyebrow">CIENCIA, CUIDADO Y BELLEZA</p>
          <h1 className="display">Tu piel,<br />en su mejor<br />versión.</h1>
          <p className="lead">Dermatología y estética en un mismo lugar.<br />Un cuidado cercano, pensado para acompañar<br />lo que tu piel necesita.</p>
          <div className="actions">
            <a className="btn" href="#contacto">Quiero conocer más <span className="arrow">↗</span></a>
            <a className="btn btn-outline" href="#especialidades">Especialidades <span className="arrow">↗</span></a>
          </div>
          <p className="eyebrow sign">NÜVARA&nbsp;&nbsp;/&nbsp;&nbsp;by Florencia Beunza</p>
        </div>
        <img className="hero-img" src="/img/retrato.jpg" alt="Retrato editorial de piel" width="572" height="576" />
      </section>

      <section className="essence wrap">
        <p className="essence-quote reveal">La salud de tu piel.<br />La confianza de sentirte vos.</p>
        <ul className="values stagger">
          {['Atención personalizada', 'Mirada integral', 'Belleza natural'].map((v, i) => (
            <li key={v}><span className="index">{pad(i + 1)}</span>{v}</li>
          ))}
        </ul>
      </section>

      <section id="especialidades" className="specialties wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">UN CUIDADO INTEGRAL</p>
            <h2 className="h2">Cada piel es única.<br />Su cuidado también.</h2>
          </div>
          <p className="muted">Un enfoque que une salud y estética,<br />con una propuesta adaptada a vos.</p>
        </div>
        <div className="grid3 stagger">
          {specialties.map(([title, img, text], i) => (
            <article key={title} className="specialty">
              <div className="frame"><img src={`/img/${img}.jpg`} alt={title} loading="lazy" /></div>
              <span className="index">{pad(i + 1)}</span>
              <h3 className="h3">{title}</h3>
              <p className="muted small-text">{text}</p>
              <a className="link" href="#contacto">Conocer más&nbsp;&nbsp;&nbsp;↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="featured wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow eyebrow-dark">TIENDA NÜVARA</p>
            <h2 className="h2">Productos para tu rutina</h2>
            <p className="muted2">Encontrá opciones para limpiar, hidratar y proteger tu piel.</p>
          </div>
          <a className="btn btn-dark" href="/productos">Ver todos los productos <span className="arrow">↗</span></a>
        </div>
        <div className="grid3 stagger">
          {products.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((p) => (
            <ProductCard key={p.name} p={p}>
              <p className="card-price">{price(p.price)}</p>
            </ProductCard>
          ))}
        </div>
        <div className="carousel-controls reveal">
          <p className="muted2 tiny">Selección de muestra · Precios ilustrativos en ARS.</p>
          <div className="pager">
            <span>{pad(page + 1)} / {pad(pages)}</span>
            <button className="circle" aria-label="Anterior" disabled={page === 0} onClick={() => setPage(page - 1)}>←</button>
            <button className="circle" aria-label="Siguiente" disabled={page === pages - 1} onClick={() => setPage(page + 1)}>→</button>
          </div>
        </div>
      </section>

      <section id="nosotros" className="philosophy wrap">
        <div className="emblem reveal">
          <img src="/img/logo-completo.jpg" alt="NÜVARA by Florencia Beunza · Dermatología & estética" width="1280" height="640" />
          <p className="eyebrow">SALUD Y BELLEZA EN EQUILIBRIO</p>
        </div>
        <div className="reveal">
          <p className="eyebrow">EL UNIVERSO NÜVARA</p>
          <h2 className="h2 h2-lg">Un espacio para<br />cuidarte, de verdad.</h2>
          <p className="lead">NÜVARA nace de una idea simple: el cuidado de tu piel merece tiempo, escucha y una mirada personal.</p>
          <p className="lead">Unimos dermatología y estética en una propuesta que pone en el centro tu bienestar y respeta lo que te hace única.</p>
          <blockquote>“Sentirte bien en tu piel.<br />Sin dejar de ser vos.”</blockquote>
          <p className="signature">by Florencia Beunza</p>
        </div>
      </section>

      <section className="visit wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">CERCA TUYO, DESDE EL PRINCIPIO</p>
            <h2 className="h2 h2-sm">El cuidado empieza por escucharte.</h2>
          </div>
          <p className="muted small-text">Un recorrido pensado para vos.</p>
        </div>
        <ol className="grid3 steps stagger">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="index">{pad(i + 1)}</span>
              <h3 className="h3 h3-sm">{title}</h3>
              <p className="muted small-text">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="preguntas" className="faq wrap">
        <div className="reveal">
          <p className="eyebrow">ESTAMOS PARA ORIENTARTE</p>
          <h2 className="h2">Antes de<br />encontrarnos.</h2>
          <p className="muted">Algunas respuestas para empezar<br />a conocernos con tranquilidad.</p>
        </div>
        <div className="faq-list stagger">
          {faqs.map(([q, a], i) => (
            <details key={q} name="faq" open={i === 0}>
              <summary>{q}</summary>
              <p className="muted small-text">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contacto" className="contact wrap">
        <div className="reveal">
          <p className="eyebrow">MUY PRONTO, MÁS CERCA TUYO</p>
          <h2 className="h2 h2-lg">Algo lindo<br />está por comenzar.</h2>
          <p className="muted">Enterate de la apertura y de todas las novedades de NÜVARA.<br />Dejanos tu contacto y acompañanos en este comienzo.</p>
        </div>
        {/* ponytail: no backend yet, the submit only confirms on screen; wire to an email/DB service before launch */}
        <form className="form reveal" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <label>Tu nombre<input name="nombre" required placeholder="¿Cómo te llamás?" autoComplete="name" /></label>
          <label>Tu email<input name="email" type="email" required placeholder="nombre@ejemplo.com" autoComplete="email" /></label>
          {sent
            ? <p className="sent fade">¡Gracias! Te vamos a avisar de la apertura.</p>
            : <button className="btn">Avisame de la apertura <span className="arrow">↗</span></button>}
          <p className="muted tiny">Usaremos tus datos solo para enviarte novedades del centro.</p>
        </form>
      </section>
    </>
  )
}
