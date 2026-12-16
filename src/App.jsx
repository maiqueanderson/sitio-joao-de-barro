import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, BedDouble, CalendarDays, Check, ChevronLeft, ChevronRight,
  Clock, Instagram, MapPin, MessageCircle, Minus, Plus, Sparkles,
  Sun, Trees, Users, X,
} from 'lucide-react'

const WHATSAPP = '5575991653901'
const WHATSAPP_DISPLAY = '(75) 99165-3901'
const INSTAGRAM = 'https://www.instagram.com/sitiojoaodebarrofsa/'
const img = (name) => `/images/${name}`

const TYPES = [
  { id: 'Day Use', icon: Sun },
  { id: 'Evento', icon: Sparkles },
  { id: 'Hospedagem', icon: BedDouble },
]

const MODALITIES = [
  {
    id: 'Day Use',
    eyebrow: 'Um dia inteiro só seu',
    title: 'Day Use',
    image: 'piscina-diversao.svg',
    alt: 'Piscina do Sítio João de Barro em dia de sol',
    text: 'O sítio inteiro, exclusivo para o seu grupo, das 8h às 17h. Piscina, churrasco, quadra e sombra boa — sem dividir o espaço com ninguém.',
    meta: ['Até 50 pessoas', '8h às 17h', 'Espaço exclusivo'],
  },
  {
    id: 'Evento',
    eyebrow: 'Celebre do seu jeito',
    title: 'Eventos',
    image: 'evento-salao.svg',
    alt: 'Salão e área de eventos do sítio ao lado da piscina',
    text: 'Aniversários, confraternizações, casamentos no gramado, formaturas e chás. Estrutura completa e natureza em volta para a sua celebração.',
    meta: ['Gramado e pavilhão', 'Estrutura completa', 'Data exclusiva'],
  },
  {
    id: 'Hospedagem',
    eyebrow: 'Durma no refúgio',
    title: 'Hospedagem',
    image: 'casa-amarela-varanda.svg',
    alt: 'Casa amarela do Sítio João de Barro com varanda',
    text: 'A casa e toda a área de lazer só para o seu grupo. Três quartos climatizados, salas amplas e o sossego de acordar cercado de verde.',
    meta: ['Até 16 pessoas', '3 quartos com ar', 'Sítio inteiro'],
  },
]

const EXPERIENCES = [
  { image: 'hero.svg', title: 'Piscinas com cascata', text: 'Adulto e infantil, para refrescar o dia inteiro.' },
  { image: 'quadra-areia.svg', title: 'Quadra de areia', text: 'Futevôlei, beach tênis e aquela resenha boa.' },
  { image: 'sinuca.svg', title: 'Salão de jogos', text: 'Sinuca, totó e jogos de tabuleiro.' },
  { image: 'convivio-mesa.svg', title: 'Área gourmet', text: 'Churrasqueira de tijolos e mesas para reunir todo mundo.' },
  { image: 'redes-descanso.svg', title: 'Redário', text: 'Sombra, brisa e zero pressa.' },
  { image: 'natureza-flores-playground.svg', title: 'Parque infantil', text: 'Espaço para a criançada brincar livre.' },
  { image: 'natureza-fogueira.svg', title: 'Fogueira', text: 'O fim de tarde perfeito, de conversa e céu aberto.' },
  { image: 'natureza-gramado.svg', title: 'Gramado e verde', text: 'Áreas verdes para descansar, jogar e celebrar.' },
]

const DETAILS = [
  {
    id: 'Day Use',
    eyebrow: 'Day Use',
    title: 'Um dia de sítio, sem olhar o relógio',
    image: 'piscina-splash.svg',
    alt: 'Mergulho na piscina do sítio',
    text: 'Você chega de manhã, o espaço é todo do seu grupo e o dia rende: piscina com cascata, churrasco na área gourmet, jogo na quadra de areia e rede na sombra para fechar a tarde.',
    items: ['Piscinas adulto e infantil com cascata', 'Área gourmet com churrasqueira', 'Quadra de areia e campinho', 'Salão de jogos e parque infantil', 'Redário e áreas verdes'],
    meta: [{ icon: Users, label: 'Até 50 pessoas' }, { icon: Clock, label: 'Das 8h às 17h' }],
  },
  {
    id: 'Evento',
    eyebrow: 'Eventos',
    title: 'Sua celebração cercada de natureza',
    image: 'natureza-gramado.svg',
    alt: 'Gramado amplo do Sítio João de Barro',
    text: 'Aniversário, confraternização da empresa, casamento no gramado, renovação de votos, formatura ou chá revelação: o sítio inteiro vira o cenário da sua festa, com privacidade total para os convidados.',
    items: ['Gramado amplo para cerimônias e festas', 'Pavilhão e salão de eventos', 'Área gourmet para o buffet e o churrasco', 'Piscinas e lazer para os convidados', 'Um evento por vez, sem dividir a data'],
    meta: [{ icon: Sparkles, label: 'Todos os tipos de celebração' }, { icon: CalendarDays, label: 'Reserve sua data' }],
  },
  {
    id: 'Hospedagem',
    eyebrow: 'Hospedagem',
    title: 'A casa amarela, só para vocês',
    image: 'hospedagem-cama.svg',
    alt: 'Quarto climatizado da hospedagem do sítio',
    text: 'Na hospedagem, o sítio inteiro é do seu grupo: casa com três quartos climatizados, sala de estar e jantar amplas, cozinha completa e toda a área de lazer — ideal para fins de semana, feriados, São João e Réveillon.',
    items: ['3 quartos climatizados', 'Sala de estar e jantar amplas', 'Cozinha completa e equipada', 'Toda a área de lazer incluída', 'Pacotes para feriados e datas especiais'],
    meta: [{ icon: Users, label: 'Até 16 pessoas' }, { icon: BedDouble, label: '3 quartos com ar-condicionado' }],
  },
]

const GALLERY = [
  ['hero.svg', 'Piscina com cascata, deck e coqueiros'],
  ['piscina-salto.svg', 'Salto na piscina'],
  ['quadra-rede-logo.svg', 'Rede da quadra com a logo do sítio'],
  ['hospedagem-cama.svg', 'Cama arrumada de um dos quartos'],
  ['domino.svg', 'Partida de dominó no salão de jogos'],
  ['detalhe-casinha-passarinho.svg', 'Casinha de passarinho no jardim'],
  ['sinuca-detalhe.svg', 'Detalhe da mesa de sinuca'],
  ['convivio-detalhe-cartas.svg', 'Jogo de cartas na área de convivência'],
  ['hospedagem-banheiro.svg', 'Banheiro da casa'],
  ['redes-descanso.svg', 'Redes de descanso na sombra'],
  ['natureza-fogueira.svg', 'Fogueira ao entardecer'],
  ['casa-amarela-varanda.svg', 'Varanda da casa amarela'],
]

const FAQS = [
  {
    q: 'O espaço é exclusivo para o meu grupo?',
    a: 'Sim. Esse é o grande diferencial do Sítio João de Barro: um grupo por vez, com privacidade total, seja no Day Use, em eventos ou na hospedagem.',
  },
  {
    q: 'Quantas pessoas cabem?',
    a: 'No Day Use, até 50 pessoas. Na hospedagem, até 16 pessoas, em 3 quartos climatizados. Para eventos, conte o tamanho da sua celebração no WhatsApp que a gente confirma o melhor formato.',
  },
  {
    q: 'Qual o horário do Day Use?',
    a: 'Das 8h às 17h, um dia inteiro para aproveitar piscinas, área gourmet, quadra de areia, salão de jogos, parque infantil e redário.',
  },
  {
    q: 'Onde fica o sítio?',
    a: 'Em Humildes, Feira de Santana – BA, pertinho da festa de São Pedro de Humildes, a cerca de 16 minutos de Berimbau e 22 minutos de São Gonçalo dos Campos.',
  },
  {
    q: 'Como faço para reservar e saber os valores?',
    a: `É só preencher o formulário desta página ou chamar no WhatsApp ${WHATSAPP_DISPLAY} com a data, o tipo de reserva e o número de pessoas. A gente confirma a disponibilidade e passa os valores por lá.`,
  },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1400)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <span ref={ref}>{n}{suffix}</span>
}

function SectionHead({ eyebrow, title, text, light = false }) {
  return (
    <div className={`section-head reveal ${light ? 'light' : ''}`}>
      <p className="eyebrow"><span />{eyebrow}<span /></p>
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  )
}

const fmtDate = (iso) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [faq, setFaq] = useState(0)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [hideFloat, setHideFloat] = useState(false)
  const [booking, setBooking] = useState({ name: '', type: 'Day Use', start: '', end: '', people: 10, notes: '' })
  const heroRef = useRef(null)
  const trackRef = useRef(null)
  const [slide, setSlide] = useState(0)
  const today = new Date().toLocaleDateString('en-CA')

  useReveal()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const reserveEl = document.getElementById('reservar')
      if (reserveEl) {
        const r = reserveEl.getBoundingClientRect()
        setHideFloat(r.top < window.innerHeight * 0.75 && r.bottom > 120)
      }
      if (heroRef.current) {
        const y = Math.min(window.scrollY, window.innerHeight)
        heroRef.current.style.transform = `translateY(${y * 0.28}px)`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu || lightbox !== null ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') { setMenu(false); setLightbox(null) }
      if (lightbox !== null && e.key === 'ArrowRight') setLightbox((lightbox + 1) % GALLERY.length)
      if (lightbox !== null && e.key === 'ArrowLeft') setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu, lightbox])

  const set = (k, v) => { setBooking((b) => ({ ...b, [k]: v })); setSent(false) }

  const goReserve = (type) => {
    if (type) set('type', type)
    setMenu(false)
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
  }

  const submit = (e) => {
    e.preventDefault()
    if (!booking.name.trim()) return setError('Conta pra gente o seu nome para montar a mensagem.')
    if (!booking.start) return setError('Escolha a data de início da reserva.')
    if (booking.end && booking.end < booking.start) return setError('A data de término precisa ser depois da data de início.')
    if (!booking.people || booking.people < 1) return setError('Informe o número de pessoas.')
    setError('')
    const period = booking.end && booking.end !== booking.start
      ? `${fmtDate(booking.start)} a ${fmtDate(booking.end)}`
      : fmtDate(booking.start)
    const lines = [
      'Olá, Sítio João de Barro! 🌞',
      '',
      `Meu nome é ${booking.name.trim()} e quero fazer uma reserva.`,
      '',
      `• Tipo de reserva: ${booking.type}`,
      `• Data: ${period}`,
      `• Número de pessoas: ${booking.people}`,
    ]
    if (booking.notes.trim()) lines.push(`• Observações: ${booking.notes.trim()}`)
    lines.push('', 'Pode me passar a disponibilidade e os valores? Obrigado(a)!')
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
    setSent(true)
  }

  const onTrackScroll = () => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('.modality-card')
    if (!card) return
    const idx = Math.round(el.scrollLeft / (card.offsetWidth + 24))
    setSlide(Math.max(0, Math.min(MODALITIES.length - 1, idx)))
  }
  const goSlide = (i) => {
    const el = trackRef.current
    const card = el?.querySelector('.modality-card')
    if (el && card) el.scrollTo({ left: i * (card.offsetWidth + 24), behavior: 'smooth' })
  }

  const nav = [
    ['O Sítio', '#o-sitio'], ['Modalidades', '#modalidades'], ['Estrutura', '#estrutura'],
    ['Galeria', '#galeria'], ['Dúvidas', '#duvidas'],
  ]

  return (
    <>
      <header className={`header ${scrolled || menu ? 'solid' : ''}`}>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label={menu ? 'Fechar menu' : 'Abrir menu'}>
          {menu ? <X size={26} strokeWidth={1.4} /> : <><span /><span /></>}
        </button>
        <nav className="nav left">
          {nav.slice(0, 3).map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="brand" href="#inicio" aria-label="Sítio João de Barro — início">
          <img src={img(scrolled || menu ? 'bird-dark.svg' : 'bird-white.svg')} alt="" />
          <span><strong>Sítio</strong><small>João de Barro</small></span>
        </a>
        <nav className="nav right">
          {nav.slice(3).map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav-ig" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram do sítio"><Instagram size={19} strokeWidth={1.6} /></a>
          <button className="btn btn-gold btn-small" onClick={() => goReserve()}>Reservar</button>
        </nav>
        <button className="btn btn-gold btn-small mobile-reserve" onClick={() => goReserve()}>Reservar</button>
      </header>

      {menu && (
        <div className="menu-overlay">
          <nav>
            {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
            <button className="menu-reserve" onClick={() => goReserve()}>Reservar <ArrowRight size={22} /></button>
          </nav>
          <div className="menu-foot">
            <span><MapPin size={15} /> Humildes, Feira de Santana – BA</span>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">@sitiojoaodebarrofsa</a>
          </div>
        </div>
      )}

      <main id="inicio">
        {/* HERO */}
        <section className="hero">
          <div className="hero-media" ref={heroRef}>
            <picture>
              <source media="(max-width: 760px)" srcSet={img('hero.svg')} />
              <img src={img('hero-wide.svg')} alt="Piscina com cascata, deck e coqueiros do Sítio João de Barro em Feira de Santana" fetchpriority="high" />
            </picture>
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light hero-in"><span />Humildes · Feira de Santana — BA<span /></p>
            <h1 className="hero-in d1">Seu refúgio para<br /><em>relaxar</em> ou celebrar</h1>
            <p className="hero-sub hero-in d2">Day Use, eventos e hospedagem exclusiva, com piscina, verde e privacidade total — um grupo por vez.</p>
            <div className="hero-ctas hero-in d3">
              <button className="btn btn-gold" onClick={() => goReserve()}>Reservar pelo WhatsApp</button>
              <a className="btn btn-ghost" href="#modalidades">Conhecer o sítio</a>
            </div>
          </div>
          <div className="scroll-line" aria-hidden="true" />
        </section>

        {/* BOOKING BAR */}
        <div className="booking-wrap">
          <form className="booking-bar reveal" onSubmit={(e) => { e.preventDefault(); goReserve() }}>
            <label>Tipo de reserva
              <select value={booking.type} onChange={(e) => set('type', e.target.value)}>
                {TYPES.map((t) => <option key={t.id}>{t.id}</option>)}
              </select>
            </label>
            <label>Data de início
              <input type="date" min={today} value={booking.start} onChange={(e) => set('start', e.target.value)} />
            </label>
            <label>Data de término
              <input type="date" min={booking.start || today} value={booking.end} onChange={(e) => set('end', e.target.value)} />
            </label>
            <label>Pessoas
              <input type="text" inputMode="numeric" pattern="[0-9]*" value={booking.people} onChange={(e) => set('people', e.target.value.replace(/\D/g, '').slice(0, 3))} />
            </label>
            <button className="btn btn-dark" type="submit">Verificar <ArrowRight size={17} /></button>
          </form>
        </div>

        {/* INTRO */}
        <section className="section intro" id="o-sitio">
          <SectionHead
            eyebrow="Bem-vindo ao Sítio João de Barro"
            title={<>Um lugar para desacelerar,<br />juntar quem você ama e criar memórias</>}
            text="Entre o verde de Humildes e o azul da piscina, o sítio recebe um grupo por vez: a sua família, a sua turma ou a sua festa, com a casa amarela, a área gourmet e todo o lazer só para vocês."
          />
          <div className="stats reveal">
            <div><strong><Counter value={50} /></strong><span>pessoas no Day Use</span></div>
            <div><strong><Counter value={16} /></strong><span>pessoas na hospedagem</span></div>
            <div><strong><Counter value={3} /></strong><span>quartos climatizados</span></div>
            <div><strong>1</strong><span>grupo por vez, privacidade total</span></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((n) => (
              <span key={n}>Day Use <i>✦</i> Eventos <i>✦</i> Hospedagem <i>✦</i> Piscina com cascata <i>✦</i> Área gourmet <i>✦</i> Quadra de areia <i>✦</i> Redário <i>✦</i> Fogueira <i>✦</i>&nbsp;</span>
            ))}
          </div>
        </div>

        {/* MODALIDADES — carrossel estilo Atlantis */}
        <section className="section modalities" id="modalidades">
          <SectionHead
            eyebrow="Como você quer aproveitar?"
            title="Três jeitos de viver o sítio"
            text="Escolha a modalidade e a gente cuida do resto. Arraste para conhecer cada uma."
          />
          <div className="carousel reveal">
            <div className="carousel-track" ref={trackRef} onScroll={onTrackScroll}>
              {MODALITIES.map((m) => (
                <article className="modality-card" key={m.id}>
                  <div className="modality-img">
                    <img src={img(m.image)} alt={m.alt} loading="lazy" />
                    <span className="modality-tag">{m.eyebrow}</span>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <ul className="meta-chips">{m.meta.map((x) => <li key={x}>{x}</li>)}</ul>
                  <button className="link-arrow" onClick={() => goReserve(m.id)}>
                    Reservar {m.title.toLowerCase()} <ArrowRight size={16} />
                  </button>
                </article>
              ))}
            </div>
            <div className="carousel-ui">
              <button onClick={() => goSlide(Math.max(0, slide - 1))} aria-label="Anterior"><ChevronLeft size={20} /></button>
              <div className="progress">
                {MODALITIES.map((m, i) => (
                  <button key={m.id} className={i === slide ? 'active' : ''} onClick={() => goSlide(i)} aria-label={`Ir para ${m.title}`} />
                ))}
              </div>
              <button onClick={() => goSlide(Math.min(MODALITIES.length - 1, slide + 1))} aria-label="Próximo"><ChevronRight size={20} /></button>
            </div>
          </div>
        </section>

        {/* ESTRUTURA */}
        <section className="section structure" id="estrutura">
          <SectionHead
            eyebrow="Estrutura completa"
            title="Tudo isso esperando por você"
            text="Do mergulho de manhã à fogueira no fim da tarde, o sítio foi feito para o dia render sem sair do lugar."
          />
          <div className="exp-track reveal">
            {EXPERIENCES.map((x, i) => (
              <article className="exp-card" key={x.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <img src={img(x.image)} alt={x.title} loading="lazy" />
                <div><h3>{x.title}</h3><p>{x.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* DETALHES ALTERNADOS */}
        {DETAILS.map((d, i) => (
          <section className={`detail ${i % 2 ? 'flip' : ''}`} key={d.id}>
            <div className="detail-img reveal">
              <img src={img(d.image)} alt={d.alt} loading="lazy" />
            </div>
            <div className="detail-body reveal">
              <p className="eyebrow left"><span />{d.eyebrow}</p>
              <h2>{d.title}</h2>
              <p>{d.text}</p>
              <ul className="check-list">
                {d.items.map((item) => <li key={item}><Check size={17} />{item}</li>)}
              </ul>
              <div className="detail-meta">
                {d.meta.map(({ icon: Icon, label }) => <span key={label}><Icon size={17} />{label}</span>)}
              </div>
              <button className="btn btn-dark" onClick={() => goReserve(d.id)}>
                Quero {d.id === 'Evento' ? 'meu evento' : d.id === 'Day Use' ? 'meu Day Use' : 'me hospedar'} <ArrowRight size={17} />
              </button>
            </div>
          </section>
        ))}

        {/* GALERIA */}
        <section className="section gallery" id="galeria">
          <SectionHead eyebrow="Galeria" title="Um gostinho do que te espera" text="Toque em uma foto para ampliar." />
          <div className="masonry reveal">
            {GALLERY.map(([file, alt], i) => (
              <button key={file} className="masonry-item" onClick={() => setLightbox(i)} aria-label={`Ampliar: ${alt}`}>
                <img src={img(file)} alt={alt} loading="lazy" />
                <span>{alt}</span>
              </button>
            ))}
          </div>
        </section>

        {/* COMO RESERVAR */}
        <section className="section steps">
          <SectionHead eyebrow="Simples assim" title="Reserve em três passos" />
          <div className="steps-grid reveal">
            {[
              ['01', 'Escolha a data', 'Selecione o tipo de reserva, as datas e o número de pessoas no formulário.'],
              ['02', 'Envie pelo WhatsApp', 'A mensagem já vai pronta e formatada — é só apertar enviar quando o WhatsApp abrir.'],
              ['03', 'Receba a confirmação', 'A gente confirma a disponibilidade, passa os valores e garante a sua data.'],
            ].map(([n, t, x]) => (
              <article key={n}><strong>{n}</strong><h3>{t}</h3><p>{x}</p></article>
            ))}
          </div>
        </section>

        {/* FORMULÁRIO */}
        <section className="reserve" id="reservar">
          <div className="reserve-media">
            <img src={img('redes-descanso.svg')} alt="Redes de descanso no Sítio João de Barro" loading="lazy" />
            <div className="reserve-quote">
              <img src={img('logo-white.svg')} alt="Logo do Sítio João de Barro" />
              <p>“Seu refúgio perfeito para relaxar ou celebrar.”</p>
              <span><MapPin size={15} /> Humildes, Feira de Santana – BA</span>
            </div>
          </div>
          <form className="reserve-form reveal" onSubmit={submit} noValidate>
            <p className="eyebrow left"><span />Faça sua reserva</p>
            <h2>Garanta a sua data</h2>
            <p className="form-intro">Preencha e, ao clicar em reservar, você cai direto no WhatsApp do sítio com tudo formatado. É só enviar.</p>

            <label className="field">Seu nome
              <input type="text" placeholder="Como podemos te chamar?" value={booking.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
            </label>

            <fieldset className="field">
              <legend>Tipo de reserva</legend>
              <div className="type-picker">
                {TYPES.map(({ id, icon: Icon }) => (
                  <button type="button" key={id} className={booking.type === id ? 'active' : ''} onClick={() => set('type', id)}>
                    <Icon size={20} strokeWidth={1.7} />{id}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="field-row">
              <label className="field">Data de início
                <input type="date" min={today} value={booking.start} onChange={(e) => set('start', e.target.value)} />
              </label>
              <label className="field">Data de término <small>(se houver)</small>
                <input type="date" min={booking.start || today} value={booking.end} onChange={(e) => set('end', e.target.value)} />
              </label>
            </div>

            <div className="field-row">
              <div className="field">Número de pessoas
                <div className="stepper">
                  <button type="button" aria-label="Diminuir pessoas" onClick={() => set('people', Math.max(1, Number(booking.people || 1) - 1))}><Minus size={16} /></button>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" value={booking.people} onChange={(e) => set('people', e.target.value.replace(/\D/g, '').slice(0, 3))} aria-label="Número de pessoas" />
                  <button type="button" aria-label="Aumentar pessoas" onClick={() => set('people', Math.min(200, Number(booking.people || 0) + 1))}><Plus size={16} /></button>
                </div>
              </div>
              <label className="field">Observações <small>(opcional)</small>
                <input type="text" placeholder="Ex.: aniversário de 30 anos" value={booking.notes} onChange={(e) => set('notes', e.target.value)} />
              </label>
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}
            {sent && <p className="form-ok"><Check size={17} /> Abrimos o WhatsApp com a sua reserva pronta — é só apertar enviar por lá.</p>}

            <button className="btn btn-whats" type="submit">
              <MessageCircle size={20} /> Reservar pelo WhatsApp
            </button>
            <p className="form-note">Sem compromisso: você confirma disponibilidade e valores direto com o sítio, no {WHATSAPP_DISPLAY}.</p>
          </form>
        </section>

        {/* FAQ */}
        <section className="section faq" id="duvidas">
          <SectionHead eyebrow="Dúvidas frequentes" title="Antes de vir, saiba" />
          <div className="faq-list reveal">
            {FAQS.map((f, i) => (
              <div className={`faq-item ${faq === i ? 'open' : ''}`} key={f.q}>
                <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>
                  {f.q}<span>{faq === i ? <Minus size={18} /> : <Plus size={18} />}</span>
                </button>
                <div className="faq-body"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="final-cta">
          <img src={img('natureza-fogueira.svg')} alt="Fogueira ao entardecer no sítio" loading="lazy" />
          <div className="final-shade" />
          <div className="final-content reveal">
            <p className="eyebrow light"><span />As datas boas voam<span /></p>
            <h2>Pronto para o seu<br /><em>dia de sítio?</em></h2>
            <button className="btn btn-gold" onClick={() => goReserve()}>Reservar agora <ArrowRight size={17} /></button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={img('logo-white.svg')} alt="Sítio João de Barro" />
            <p>Seu refúgio perfeito para relaxar ou celebrar. Sítio para alugar em Humildes, Feira de Santana – BA, para Day Use, eventos e hospedagem exclusiva.</p>
          </div>
          <nav>
            <h4>Navegue</h4>
            {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href="#reservar">Reservar</a>
          </nav>
          <nav>
            <h4>Modalidades</h4>
            {MODALITIES.map((m) => (
              <button key={m.id} className="footer-link" onClick={() => goReserve(m.id)}>{m.title}</button>
            ))}
          </nav>
          <div>
            <h4>Contato</h4>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> {WHATSAPP_DISPLAY}</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={16} /> @sitiojoaodebarrofsa</a>
            <address className="footer-loc"><MapPin size={16} /> Humildes, Feira de Santana – Bahia</address>
            <span className="footer-loc"><Trees size={16} /> Day Use · Eventos · Hospedagem</span>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Sítio João de Barro. Todos os direitos reservados.</span>
          <a href="https://www.aniloxdesign.com.br/" target="_blank" rel="noreferrer">Site por Anilox Design <ArrowUpRight size={14} /></a>
        </div>
      </footer>

      <a className={`whats-float ${hideFloat ? 'hidden' : ''}`} href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá, Sítio João de Barro! Quero informações sobre uma reserva.')}`} target="_blank" rel="noreferrer" aria-label="Falar com o sítio no WhatsApp">
        <MessageCircle size={26} />
      </a>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-label="Foto ampliada" onClick={() => setLightbox(null)}>
          <button className="lb-close" aria-label="Fechar"><X size={28} /></button>
          <button className="lb-prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length) }}><ChevronLeft size={30} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={img(GALLERY[lightbox][0])} alt={GALLERY[lightbox][1]} />
            <figcaption>{GALLERY[lightbox][1]} · {lightbox + 1}/{GALLERY.length}</figcaption>
          </figure>
          <button className="lb-next" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % GALLERY.length) }}><ChevronRight size={30} /></button>
        </div>
      )}
    </>
  )
}
