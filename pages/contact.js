import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Contact() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Contact Us - Uma's Wardrobe</title>
        <meta name="description" content="Get in touch with Uma's Wardrobe" />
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
          <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Contact Us</h1>
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#9a5f4c' }}>
              Get in touch with us for any inquiries about our saree collection.
            </p>
            <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 2px 16px rgba(184, 92, 56, 0.08)' }}>
              <p style={{ marginBottom: '1rem' }}><strong>Email:</strong> info@umaswardrobe.com</p>
              <p style={{ marginBottom: '1rem' }}><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p style={{ marginBottom: '2rem' }}><strong>Address:</strong> 123 Fashion Street, Style City, SC 12345</p>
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