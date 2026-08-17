import { useState } from 'react'
import './App.css'

const menuCourses = [
  {
    course: 'First',
    dish: 'Charred octopus, smoked paprika oil',
    price: '₹620',
  },
  {
    course: 'Second',
    dish: 'Slow-roasted lamb shoulder, clove jus',
    price: '₹980',
  },
  {
    course: 'Third',
    dish: 'Burnt honey tart, sea salt',
    price: '₹410',
  },
]

const gallery = [
  { label: 'The pass, service hour' },
  { label: 'Copper reduction, hand-poured' },
  { label: 'Clove & citrus, first plate' },
  { label: 'The dining room, evening light' },
]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-row">
        <a href="#top" className="wordmark">Copper&nbsp;&amp;&nbsp;Clove</a>
        <nav className={`links ${open ? 'is-open' : ''}`}>
          <a href="#menu" onClick={() => setOpen(false)}>Menu</a>
          <a href="#story" onClick={() => setOpen(false)}>Story</a>
          <a href="#gallery" onClick={() => setOpen(false)}>Gallery</a>
          <a href="#reserve" onClick={() => setOpen(false)}>Reserve</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <p className="eyebrow">Est. 2018 · Open Tues–Sun, 6pm–midnight</p>
        <h1>
          Slow fire.<br />Sharp spice.<br /><span className="accent">One table.</span>
        </h1>
        <p className="hero-copy">
          A nine-seat kitchen built around a single wood-fired hearth. We cook
          one menu a night, built that morning from what came in.
        </p>
        <div className="hero-actions">
          <a href="#reserve" className="btn btn-solid">Reserve a seat</a>
          <a href="#menu" className="btn">See tonight's menu</a>
        </div>
      </div>
    </section>
  )
}

function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <p className="eyebrow">Tonight's plates</p>
        <h2>Three courses, in order</h2>
        <ol className="menu-list">
          {menuCourses.map((item, i) => (
            <li key={item.dish} className="menu-item">
              <span className="menu-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="menu-text">
                <span className="menu-course">{item.course}</span>
                <span className="menu-dish">{item.dish}</span>
              </div>
              <span className="menu-price">{item.price}</span>
            </li>
          ))}
        </ol>
        <p className="menu-note">Menu changes nightly with the market. Dietary notes welcomed at booking.</p>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section id="story" className="story">
      <div className="container story-grid">
        <div className="story-block">
          <span className="story-num">01</span>
          <h3>The hearth</h3>
          <p>Everything that leaves the kitchen passes over the same oak fire, from the first plate to the last.</p>
        </div>
        <div className="story-block">
          <span className="story-num">02</span>
          <h3>The table</h3>
          <p>Nine seats face the pass. You watch the plate get built, not just served.</p>
        </div>
        <div className="story-block">
          <span className="story-num">03</span>
          <h3>The list</h3>
          <p>No printed menu. The chef tells you what's cooking, and you decide how much of it you want.</p>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <p className="eyebrow">Inside</p>
        <h2>A look at service</h2>
        <div className="gallery-grid">
          {gallery.map((g) => (
            <div key={g.label} className="gallery-tile">
              <span>{g.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reserve() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="reserve">
      <div className="container reserve-grid">
        <div>
          <p className="eyebrow">Booking</p>
          <h2>Reserve your seat</h2>
          <p className="reserve-copy">Nine seats, one seating a night. We hold tables for 15 minutes past booking time.</p>
        </div>
        {submitted ? (
          <div className="reserve-confirm">
            <h3>You're on the list.</h3>
            <p>We'll confirm by email within a day. Look out for a note from the kitchen.</p>
          </div>
        ) : (
          <form className="reserve-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <div className="form-row">
              <label>
                Date
                <input type="date" name="date" required />
              </label>
              <label>
                Guests
                <select name="guests" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="btn btn-solid">Confirm reservation</button>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <span>Copper &amp; Clove — 14 Harbour Lane</span>
        <span>&copy; {new Date().getFullYear()} Copper &amp; Clove</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <Menu />
      <Story />
      <Gallery />
      <Reserve />
      <Footer />
    </div>
  )
}
