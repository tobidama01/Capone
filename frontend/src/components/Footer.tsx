import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>♦</span> CAPONE
          </div>
          <p className={styles.description}>
            Transformando o atendimento de negócios através de automações inteligentes e CRMs otimizados.
          </p>
          <div className={styles.social}>
            <a href="#" className={styles.socialLink} aria-label="Instagram">IG</a>
            <a href="#" className={styles.socialLink} aria-label="LinkedIn">LI</a>
            <a href="#" className={styles.socialLink} aria-label="Twitter">X</a>
          </div>
        </div>

        <div className={styles.column}>
          <h4 className={styles.colTitle}>Soluções</h4>
          <nav className={styles.linkList}>
            <Link href="#odontologia" className={styles.link}>Clínica de Odontologia</Link>
            <Link href="#barbearia" className={styles.link}>Barbearia</Link>
            <Link href="#petshop" className={styles.link}>Pet Shop</Link>
            <Link href="#advocacia" className={styles.link}>Advocacia</Link>
            <Link href="#psicologia" className={styles.link}>Psicologia</Link>
          </nav>
        </div>

        <div className={styles.column}>
          <h4 className={styles.colTitle}>Empresa</h4>
          <nav className={styles.linkList}>
            <Link href="#sobre" className={styles.link}>Sobre Nós</Link>
            <Link href="#cases" className={styles.link}>Casos de Sucesso</Link>
            <Link href="#carreiras" className={styles.link}>Carreiras</Link>
            <Link href="#contato" className={styles.link}>Contato</Link>
          </nav>
        </div>

        <div className={styles.column}>
          <h4 className={styles.colTitle}>Suporte</h4>
          <nav className={styles.linkList}>
            <Link href="#faq" className={styles.link}>FAQ</Link>
            <Link href="#ajuda" className={styles.link}>Central de Ajuda</Link>
            <Link href="#api" className={styles.link}>Documentação da API</Link>
          </nav>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Capone Automações. Todos os direitos reservados.</p>
        <div className={styles.legalLinks}>
          <Link href="#privacidade">Política de Privacidade</Link>
          <Link href="#termos">Termos de Serviço</Link>
        </div>
      </div>
    </footer>
  );
}
