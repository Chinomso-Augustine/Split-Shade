import { useEffect, useRef, useState } from 'react'
import assembledRender from './assets/split-shade-assembled-render.webp'
import topPhoto from './assets/split-shade-top.webp'
import baseRender from './assets/split-shade-base-render.webp'
import halvesRender from './assets/split-shade-halves-render.webp'
import partsPhoto from './assets/split-shade-parts.webp'
import demoVideo from './assets/split-shade-demo.mp4'
import demoPoster from './assets/split-shade-demo-poster.webp'
import { formatPrice, product } from './product'
import './App.css'

const homePath = import.meta.env.BASE_URL
const missionPath = homePath + 'mission/'
const aboutPath = homePath + 'about/'

const navigation = [
  { id: 'home', label: 'Home', href: homePath },
  { id: 'mission', label: 'Mission', href: missionPath },
  { id: 'about', label: 'About', href: aboutPath },
]

const partDetails = [
  {
    material: 'wood',
    name: 'Laser-cut wood base',
    description: 'The round wood disc joins the two printed halves. Its center opening leaves room for the light socket.',
    image: baseRender,
    alt: 'Round wood base design with a center opening for the socket',
  },
  {
    material: 'black',
    name: 'Black 3D-printed half',
    description: 'The opaque shell blocks direct light on the side facing the bed.',
    image: halvesRender,
    alt: 'Black curved shell shown in the shade design',
  },
  {
    material: 'white',
    name: 'White 3D-printed half',
    description: 'The translucent shell lets light through toward the desk side of the room.',
    image: halvesRender,
    alt: 'White curved shell shown in the shade design',
  },
]

const iconPaths = {
  bag: 'M5 7h14l1 14H4L5 7Z M8.5 9V6a3.5 3.5 0 0 1 7 0v3',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 4v15m-6-6 6 6 6-6',
  minus: 'M5 12h14',
  plus: 'M5 12h14m-7-7v14',
  moon: 'M20.2 15.4A8.6 8.6 0 0 1 8.6 3.8a8.6 8.6 0 1 0 11.6 11.6Z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42',
  close: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6',
}

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

function ProductImage({ decorative = false }) {
  const { src, alt, cutout } = product.image

  return (
    <div className={cutout ? 'product-image product-image--cutout' : 'product-image'}>
      <img src={src} alt={decorative ? '' : alt} />
    </div>
  )
}

function QuantityPicker({ quantity, setQuantity }) {
  return (
    <div className="quantity-picker" role="group" aria-label="Quantity">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity === 1}
        onClick={() => setQuantity((current) => Math.max(1, current - 1))}
      >
        <Icon name="minus" />
      </button>
      <output aria-label="Selected quantity">{quantity}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => setQuantity((current) => current + 1)}
      >
        <Icon name="plus" />
      </button>
    </div>
  )
}

function HomePage({ quantity, setQuantity, onBuy }) {
  const unitPrice = formatPrice(product.priceInCents)

  return (
    <>
      <section className="shell hero" id="home" aria-labelledby="product-title">
        <div className="hero-intro">
          <p className="eyebrow"><span aria-hidden="true" />Ceiling light shade</p>
          <h1 id="product-title">{product.name}</h1>
          <p className="hero-description">
            Split Shade directs more light to one side of a shared college dorm room or apartment, so one roommate can study while the other sleeps with less direct light.
          </p>
        </div>

        <figure className="hero-visual split-surface">
          <ProductImage />
          <figcaption className="visual-caption">
            <span><Icon name="moon" /> Dimmer side</span>
            <span><Icon name="sun" /> Brighter side</span>
          </figcaption>
        </figure>

        <div className="hero-purchase">
          <p className="price-line"><strong>{unitPrice}</strong><span>Demo price</span></p>
          <div className="purchase-controls">
            <QuantityPicker quantity={quantity} setQuantity={setQuantity} />
            <button className="primary-button buy-button" type="button" aria-haspopup="dialog" onClick={onBuy}>
              Buy Now <Icon name="arrow" />
            </button>
          </div>
          <a className="text-link hero-guide-link" href={missionPath}>Explore our mission <Icon name="arrow" /></a>
        </div>
      </section>
      <section className="demo-section" aria-labelledby="demo-title">
        <div className="shell demo-content">
          <h2 className="parts-title" id="demo-title">Split Shade demo</h2>
          <video
            className="demo-player"
            aria-labelledby="demo-title"
            width="1280"
            height="720"
            poster={demoPoster}
            controls
            playsInline
            preload="none"
          >
            <source src={demoVideo} type="video/mp4" />
            <a href={demoVideo}>Download the demo video</a>
          </video>
        </div>
      </section>
      <section className="home-gallery" aria-labelledby="gallery-title">
        <div className="shell">
          <h2 className="parts-title" id="gallery-title">Prototype views</h2>
          <div className="gallery-grid">
            <figure>
              <img
                src={assembledRender}
                alt="Render of the assembled cylindrical shade with its round wood base at the top"
                width="1280"
                height="758"
                loading="lazy"
              />
              <figcaption>Assembled design</figcaption>
            </figure>
            <figure>
              <img
                src={topPhoto}
                alt="Photograph of the two-tone shade from above, next to the round base and bulb"
                width="1120"
                height="1371"
                loading="lazy"
              />
              <figcaption>Physical prototype from above</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  )
}

function MissionPage() {
  return (
    <section id="mission" aria-labelledby="mission-title">
      <div className="shell">
        <div className="mission-intro">
          <div>
            <p className="eyebrow"><span aria-hidden="true" />Our mission</p>
            <h1 className="section-title" id="mission-title">A better way to share a room</h1>
          </div>
          <p>
            Our mission is to help more students feel comfortable sharing a room and make living together a more positive experience.
            Split Shade helps roommates with different sleep schedules and lighting preferences keep their own routines, with fewer disagreements over the light switch.
          </p>
        </div>

        <div className="room-sides">
          <article className="room-side room-side--dim">
            <span className="room-icon"><Icon name="moon" /></span>
            <h2>Dimmer side</h2>
            <p>Less direct light for a roommate who wants to sleep early before an exam or prefers to study in dim light.</p>
          </article>
          <article className="room-side room-side--bright">
            <span className="room-icon"><Icon name="sun" /></span>
            <h2>Brighter side</h2>
            <p>More light for a roommate who needs to finish homework or read after dark.</p>
          </article>
        </div>
        <a className="text-link mission-guide-link" href={aboutPath}>Explore the design <Icon name="arrow" /></a>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="shell about-story">
        <div className="about-copy">
          <p className="eyebrow"><span aria-hidden="true" />About the design</p>
          <h1 className="section-title" id="about-title">Why I designed Split Shade</h1>
          <p>
            Have you ever pulled a blanket over your face because your roommate still needed the light on?
            Maybe you were trying to get to sleep before an exam while your roommate was finishing homework.
          </p>
          <p>
            I prefer to study in dim light, too. I designed Split Shade to keep one side of the room brighter and the other dimmer,
            so roommates can study or sleep without arguing over the light switch.
          </p>
        </div>
        <figure className="about-figure">
          <img
            className="about-photo"
            src={partsPhoto}
            alt="Black and white prototype halves beside the round wooden base and bulb"
            width="1200"
            height="1436"
            loading="lazy"
          />
          <figcaption>Physical prototype with the wood base removed.</figcaption>
        </figure>
      </div>

      <section className="part-section" aria-labelledby="parts-title">
        <div className="shell">
          <h2 className="parts-title" id="parts-title">The three parts of Split Shade</h2>
          <ul className="part-list" role="list">
            {partDetails.map(({ material, name, description, image, alt }) => (
              <li key={material}>
                <div className={`part-image part-image--${material}`}>
                  <img src={image} alt={alt} />
                </div>
                <div className="part-copy">
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </section>
  )
}

function readQuantity(key, minimum) {
  try {
    const stored = window.sessionStorage.getItem(key)
    const value = Number(stored)
    return stored !== null && Number.isSafeInteger(value) && value >= minimum ? value : null
  } catch {
    return null
  }
}

function useSessionQuantity(key, minimum) {
  const [quantity, setQuantity] = useState(() => readQuantity(key, minimum) ?? minimum)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, String(quantity))
    } catch {
      // The current page can continue using its in-memory quantity.
    }
  }, [key, quantity])

  useEffect(() => {
    function restoreQuantity(event) {
      if (event.persisted) {
        const saved = readQuantity(key, minimum)
        if (saved !== null) setQuantity(saved)
      }
    }

    window.addEventListener('pageshow', restoreQuantity)
    return () => window.removeEventListener('pageshow', restoreQuantity)
  }, [key, minimum])

  return [quantity, setQuantity]
}

function App({ page }) {
  const [quantity, setQuantity] = useSessionQuantity('split-shade-quantity', 1)
  const [cartQuantity, setCartQuantity] = useSessionQuantity('split-shade-cart', 0)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const cartDialog = useRef(null)
  const cartTrigger = useRef(null)
  const cartTitle = useRef(null)
  const cartPrice = formatPrice(product.priceInCents * cartQuantity)
  const unitPrice = formatPrice(product.priceInCents)

  useEffect(() => {
    if (orderPlaced) cartTitle.current.focus()
  }, [orderPlaced])

  function openCart(event) {
    cartTrigger.current = event.currentTarget
    setOrderPlaced(false)
    cartDialog.current.showModal()
  }

  function buyNow(event) {
    setCartQuantity(quantity)
    openCart(event)
  }

  function removeFromCart() {
    setCartQuantity(0)
    cartTitle.current.focus()
  }

  function confirmPurchase() {
    setCartQuantity(0)
    setOrderPlaced(true)
  }

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <div className="wordmark">
            <span className="brand-mark" aria-hidden="true" />
            {product.name}
          </div>
          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map(({ id, label, href }) => (
              <a key={id} href={href} aria-current={page === id ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <button
            className="header-cart icon-button"
            type="button"
            aria-label={cartQuantity ? `Open cart, ${cartQuantity} ${cartQuantity === 1 ? 'item' : 'items'}` : 'Open cart'}
            aria-haspopup="dialog"
            onClick={openCart}
          >
            <Icon name="bag" />
            {cartQuantity > 0 && <span className="cart-count" aria-hidden="true">{cartQuantity}</span>}
          </button>
        </div>
      </header>

      <main className={page === 'mission' ? 'mission' : undefined}>
        {page === 'home' && <HomePage quantity={quantity} setQuantity={setQuantity} onBuy={buyNow} />}
        {page === 'mission' && <MissionPage />}
        {page === 'about' && <AboutPage />}
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="wordmark"><span className="brand-mark" aria-hidden="true" />{product.name}</div>
          {page === 'home' ? (
            <a className="text-link back-link" href="#home">Back to top <Icon name="down" /></a>
          ) : (
            <a className="text-link back-link" href={homePath}>Back to product <Icon name="arrow" /></a>
          )}
        </div>
      </footer>

      <dialog
        className="cart-drawer"
        aria-labelledby="cart-title"
        ref={cartDialog}
        onClose={() => cartTrigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) cartDialog.current.close()
        }}
      >
        <div className="drawer-inner">
          <div className="drawer-header">
            <h2 id="cart-title" ref={cartTitle} tabIndex={-1}>{orderPlaced ? 'Order placed!' : 'Your cart'}</h2>
            <button className="icon-button" type="button" aria-label="Close cart" onClick={() => cartDialog.current.close()}>
              <Icon name="close" />
            </button>
          </div>

          {orderPlaced ? (
            <div className="drawer-message">
              <span className="success-icon"><Icon name="check" /></span>
              <p>This was a demo order. No payment was collected.</p>
              <button className="primary-button" type="button" onClick={() => cartDialog.current.close()}>
                Continue browsing
              </button>
            </div>
          ) : cartQuantity > 0 ? (
            <>
              <div className="cart-item">
                <div className="cart-thumbnail split-surface"><ProductImage decorative /></div>
                <div className="cart-item-details">
                  <h3>{product.name}</h3>
                  <p>{unitPrice} each</p>
                  <div className="cart-item-controls">
                    <QuantityPicker quantity={cartQuantity} setQuantity={setCartQuantity} />
                    <button className="remove-button" type="button" onClick={removeFromCart}>Remove</button>
                  </div>
                </div>
              </div>
              <div className="drawer-summary">
                <div className="subtotal">
                  <span>Subtotal</span>
                  <output aria-label="Subtotal">{cartPrice}</output>
                </div>
                <button className="primary-button" type="button" onClick={confirmPurchase}>
                  Confirm Purchase <Icon name="arrow" />
                </button>
              </div>
            </>
          ) : (
            <div className="drawer-message">
              <p>Your cart is empty.</p>
              <button className="primary-button" type="button" onClick={() => cartDialog.current.close()}>
                Continue browsing
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}

export default App
