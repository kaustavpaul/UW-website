import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function HotBuys() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Hot Buys - Uma's Wardrobe</title>
        <meta name="description" content="Best selling sarees at Uma's Wardrobe" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;900&display=swap" rel="stylesheet" />
      </Head>
      <header className={styles.header}>
        <div className={styles.logoRow}>
          <span className={styles.logoIcon}>👜</span>
          <h2 className={styles.brand}>Uma's Wardrobe</h2>
        </div>
        <nav className={styles.navLinks}>
          <Link href="/">Home</Link>
        </nav>
        <div className={styles.headerIcons}>
          <button title="Search">🔍</button>
          <button title="Account">👤</button>
          <button title="Cart">🛒</button>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.section}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Hot Buys</h1>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#9a5f4c' }}>
              Our most popular and trending sarees that customers love.
            </p>
            <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 2px 16px rgba(184, 92, 56, 0.08)' }}>
              <p style={{ marginBottom: '1rem' }}>🔥 <strong>Best Seller: Kanjivaram Silk</strong></p>
              <p style={{ marginBottom: '1rem' }}>🔥 <strong>Trending: Designer Georgette</strong></p>
              <p style={{ marginBottom: '1rem' }}>🔥 <strong>Popular: Cotton Chanderi</strong></p>
              <p style={{ marginBottom: '2rem' }}>🔥 <strong>Favorites: Bridal Banarasi</strong></p>
              <Link href="/">
                <button className={styles.cta}>Back to Home</button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
        <div className={styles.socialIcons}>
          <span title="Facebook">📘</span>
          <span title="Twitter">🐦</span>
          <span title="Instagram">📸</span>
        </div>
        <p>&copy; {new Date().getFullYear()} Uma's Wardrobe. All rights reserved.</p>
      </footer>
    </div>
  );
} 