import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>♦</span> CAPONE
      </div>
      
      <nav className={styles.nav}>
        <Link href="#inicio" className={styles.navLink}>Início</Link>
        <Link href="#servicos" className={styles.navLink}>Serviços</Link>
        <Link href="#sobre" className={styles.navLink}>Sobre</Link>
        <Link href="#contato" className={styles.navLink}>Contato</Link>
      </nav>

      <div className={styles.actions}>
        <button className={styles.cartButton} aria-label="Carrinho">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span className={styles.cartBadge}>0</span>
        </button>
        <button className={styles.ctaButton}>Assinar Agora</button>
      </div>
    </header>
  );
}
