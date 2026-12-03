import { useState } from "react";
import logo from "./assets/cemilmate-logo.png";
import collection from "./assets/product-collection.png";
import mustofrench from "./assets/mustofrench.png";
import makaroniq from "./assets/makaroniq.png";
import bagorich from "./assets/bagorich.png";
import instagramLogo from "./assets/instagram-logo.png";
import tiktokLogo from "./assets/tiktok-logo.png";
import whatsappLogo from "./assets/WhatsApp.svg.png";

const products = [
  {
    id: "mustofrench",
    name: "Mustofrench",
    subtitle: "Crunchy & gurih",
    description:
      "Renyah, gurih, dan kaya rasa dalam setiap gigitan. Teman ngemil yang pas kapan saja.",
    price: "Rp 17.000",
    image: mustofrench,
    tag: "GURIH & RENYAH",
    color: "orange",
  },
  {
    id: "makaroniq",
    name: "Makaroniq",
    subtitle: "Sensasi spicy",
    description:
      "Camilan makaroni dengan sensasi pedas gurih yang bikin nagih dan susah berhenti.",
    price: "Rp 10.000",
    image: makaroniq,
    tag: "PEDAS GURIH",
    color: "red",
  },
  {
    id: "bagorich",
    name: "Bagorich",
    subtitle: "Aroma bawang",
    description:
      "Bawang goreng renyah dengan aroma khas dan rasa gurih yang bikin ketagihan.",
    price: "Rp 26.000",
    image: bagorich,
    tag: "GURIH BAWANG",
    color: "brown",
  },
];

const benefits = [
  {
    icon: "✦",
    title: "Bahan Berkualitas",
    text: "Dipilih untuk menghadirkan camilan yang nikmat.",
  },
  {
    icon: "♧",
    title: "Tanpa Pengawet",
    text: "Nikmati camilan dengan lebih tenang.",
  },
  {
    icon: "♡",
    title: "Rasa Authentic",
    text: "Rasa khas yang cocok menemani harimu.",
  },
  {
    icon: "▣",
    title: "Praktis & Higienis",
    text: "Kemasan praktis untuk dinikmati kapan saja.",
  },
];

const whatsappLink = (productName = "") => {
  const message = productName
    ? `Halo CemilMaté! Saya tertarik dengan produk ${productName}. Boleh minta info pemesanan?`
    : "Halo CemilMaté! Saya ingin tahu informasi produk dan cara pemesanannya.";
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
};

function ArrowIcon() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement">
        <span className="announcement-spark">✦</span>
        Teman ngemil kapan saja — kenali semua varian CemilMaté!
        <span className="announcement-spark">✦</span>
      </div>
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="CemilMaté beranda"
        >
          <img src={logo} alt="CemilMaté" />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Buka navigasi"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>
            Beranda
          </a>
          <a href="#produk" onClick={closeMenu}>
            Produk
          </a>
          <a href="#tentang" onClick={closeMenu}>
            Tentang Kami
          </a>
          <a href="#keunggulan" onClick={closeMenu}>
            Keunggulan
          </a>
          <a
            className="nav-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Hubungi Kami <ArrowIcon />
          </a>
        </nav>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="eyebrow-dot"></span> Camilan seru untuk setiap momen
        </div>
        <h1>
          Teman Ngemil
          <br />
          <span>Kapan Saja!</span>
        </h1>
        <p>
          Tiga pilihan, satu kenikmatan. Temukan camilan favoritmu dan buat
          setiap momen jadi lebih berwarna bersama CemilMaté.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#produk">
            Kenali Produk <ArrowIcon />
          </a>
          <a
            className="text-link"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            Tanya cara pesan
          </a>
        </div>
        <div className="hero-note">
          <span className="note-stars">★★★★★</span>
          <span>Rasa seru di setiap gigitan</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-sun"></div>
        <div className="hero-sticker sticker-top">
          SNACK
          <br />
          TIME!
        </div>
        <img
          src={collection}
          alt="Tiga produk CemilMaté: Mustofrench, Makaroniq, dan Bagorich"
        />
        <div className="hero-caption">
          <span>3</span>
          <div>
            <strong>Varian favorit</strong>
            <small>Pilih camilanmu!</small>
          </div>
        </div>
        <span className="floating-pepper pepper-one">🌶️</span>
        <span className="floating-pepper pepper-two">✦</span>
      </div>
      <div className="hero-bottom-label">
        CRUNCHY <span>•</span> TASTY <span>•</span> HAPPY
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="benefits-section" id="keunggulan">
      <div className="section-wrap">
        <div className="section-heading compact">
          <span className="kicker">KENAPA CEMILMATÉ?</span>
          <h2>
            Ngemil makin <span>asyik!</span>
          </h2>
          <p>
            Hal-hal kecil yang bikin waktu ngemil terasa lebih menyenangkan.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map((item, index) => (
            <article className="benefit-item" key={item.title}>
              <div className={`benefit-icon benefit-${index}`}>{item.icon}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="products-section section-wrap" id="produk">
      <div className="section-heading">
        <span className="kicker">PILIHAN CEMILMATÉ</span>
        <h2>
          Tiga varian, <span>tiga keseruan!</span>
        </h2>
        <p>
          Masing-masing punya karakter rasa yang siap menemani waktu santaimu.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <article className={`product-card ${product.color}`} key={product.id}>
            <div className="product-image-wrap">
              <span className="product-number">0{index + 1}</span>
              <span className="product-tag">{product.tag}</span>
              <img
                src={product.image}
                alt={`Produk CemilMaté ${product.name}`}
              />
            </div>
            <div className="product-info">
              <div className="product-subtitle">{product.subtitle}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-bottom">
                <div className="product-price">
                  <small>Mulai dari</small>
                  <strong>{product.price}</strong>
                </div>
                <a
                  className="round-link"
                  href={whatsappLink(product.name)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Tanya ${product.name} via WhatsApp`}
                >
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="product-footnote">
        *Harga mengikuti informasi pada katalog produk dan dapat berubah
        sewaktu-waktu.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-wrap" id="tentang">
      <div className="about-art">
        <div className="about-shape"></div>
        <img src={collection} alt="Koleksi camilan CemilMaté" />
        <span className="about-burst">YUM!</span>
      </div>
      <div className="about-copy">
        <span className="kicker">KENALAN DENGAN KAMI</span>
        <h2>
          Setiap gigitan punya <span>ceritanya.</span>
        </h2>
        <p>
          CemilMaté hadir sebagai teman ngemil kapan saja. Dengan tiga pilihan
          camilan yang punya karakter berbeda, selalu ada rasa yang pas untuk
          menemani waktu santai, bekerja, belajar, atau berbagi bersama orang
          terdekat.
        </p>
        <p>
          Pilih yang renyah, pilih yang pedas, atau pilih aroma bawang yang
          khas. Semuanya punya satu tujuan: bikin momen ngemil jadi lebih
          menyenangkan.
        </p>
        <a className="button button-dark" href="#produk">
          Jelajahi Varian <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function PromoCTA() {
  return (
    <section className="cta-section section-wrap">
      <div className="cta-card">
        <div className="cta-decoration">✦</div>
        <div>
          <span className="kicker">WAKTUNYA NGEMIL!</span>
          <h2>
            Sudah siap menemukan
            <br />
            favoritmu?
          </h2>
          <p>
            Yuk, kenali semua varian CemilMaté dan tanyakan cara pemesanannya.
          </p>
        </div>
        <a
          className="button button-light"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          Hubungi via WhatsApp <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <img src={logo} alt="CemilMaté" />
          <p>Teman Ngemil Kapan Saja!</p>
        </div>
        <div className="footer-nav">
          <strong>Jelajahi</strong>
          <a href="#home">Beranda</a>
          <a href="#produk">Produk</a>
          <a href="#tentang">Tentang Kami</a>
        </div>
        <div className="footer-nav">
          <strong>Temukan Kami</strong>
          <a
            className="social-link"
            href="https://www.instagram.com/cemilmate21/"
            target="_blank"
            rel="noreferrer"
          >
            <img src={instagramLogo} alt="" />{" "}
            <span>
              Instagram <ArrowIcon />
            </span>
          </a>
          <a
            className="social-link"
            href="https://www.tiktok.com/@cemilmate21"
            target="_blank"
            rel="noreferrer"
          >
            <img src={tiktokLogo} alt="" />{" "}
            <span>
              TikTok <ArrowIcon />
            </span>
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="Hubungi CemilMaté via WhatsApp"
            className="social-link"
          >
            <img src={whatsappLogo} alt="WhatsApp" />
            <span>WhatsApp ↗</span>
          </a>
        </div>
        <div className="footer-message">
          <span>MADE FOR YOUR SNACK TIME</span>
          <div>
            Ngemil dulu,
            <br />
            <b>baru lanjut!</b>
          </div>
        </div>
      </div>
      <div className="footer-bottom section-wrap">
        <span>
          © {new Date().getFullYear()} CemilMaté. All rights reserved.
        </span>
        <span>Dibuat dengan ♥ untuk teman ngemilmu.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Products />
        <About />
        <PromoCTA />
      </main>
      <Footer />
      <a
        className="floating-contact"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Hubungi CemilMaté via WhatsApp"
      >
        <span>✆</span>
        <b>Chat kami</b>
      </a>
    </>
  );
}
