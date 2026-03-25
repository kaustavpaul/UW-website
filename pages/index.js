
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

const featuredCollection = {
  title: 'Featured Collection',
  desc: 'Explore our curated selection of exquisite sarees',
  img: '/sample-image-10.png',
};

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Uma's Wardrobe</title>
        <meta name="description" content="Discover the timeless elegance of Indian sarees at Uma's Wardrobe" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;900&family=Great+Vibes:wght@400&family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet" />
      </Head>
      <header className={styles.header}>
        <div className={styles.logoRow}>
          <span className={styles.logoIcon}>👜</span>
          <h2 className={styles.brand}>Uma's Wardrobe</h2>
        </div>
        <div className={styles.headerIcons}>
          <button title="Search">🔍</button>
          <button title="Account">👤</button>
          <button title="Cart">🛒</button>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>Embrace Tradition, Redefined</h1>
            <h2>Discover the timeless elegance of Indian sarees, curated for the modern woman.</h2>
            <Link href="/contact">
              <button className={styles.cta}>Contact Us</button>
            </Link>
          </div>
        </section>
        <section className={styles.section} id="sarees">
          <h2>{featuredCollection.title}</h2>
          <div className={styles.featuredCollection}>
            <div className={styles.featuredCollectionImg} style={{ backgroundImage: `url(${featuredCollection.img})` }} />
            <div className={styles.featuredCollectionContent}>
              <p className={styles.featuredCollectionDesc}>{featuredCollection.desc}</p>
              <div className={styles.featuredCollectionButtons}>
                <div className={styles.topButtons}>
                  <Link href="/new-arrivals">
                    <button className={styles.collectionBtn}>New Arrivals</button>
                  </Link>
                  <Link href="/hot-buys">
                    <button className={styles.collectionBtn}>Hot Buys</button>
                  </Link>
                </div>
                <Link href="/view-all">
                  <button className={styles.viewAllBtn}>View All</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.socialMediaSection}>
          <div className={styles.socialMediaContent}>
            <h1>Follow Us on Social Media</h1>
            <p>Stay connected with us for the latest collections, fashion tips, and exclusive offers.</p>
            <div className={styles.socialMediaLinks}>
              <a href="#" className={styles.socialLink} title="Follow us on Facebook">
                <span className={styles.socialIcon}>📘</span>
                <span>Facebook</span>
              </a>
              <a href="#" className={styles.socialLink} title="Follow us on Instagram">
                <span className={styles.socialIcon}>📸</span>
                <span>Instagram</span>
              </a>
              <a href="#" className={styles.socialLink} title="Contact us on WhatsApp">
                <span className={styles.socialIcon}>💬</span>
                <span>WhatsApp</span>
              </a>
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
