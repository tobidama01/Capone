import Link from 'next/link';
import styles from './Catalog.module.css';

const services = [
  {
    id: 'odontologia',
    title: 'Clínica de Odontologia',
    description: 'Gestão inteligente de consultas, confirmações via WhatsApp e redução de faltas para o seu consultório.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C7 2 5 6 5 10c0 4.5 3 6.5 4 10 1 3.5 2 4 3 4s2-.5 3-4c1-3.5 4-5.5 4-10 0-4-2-8-7-8z"></path>
      </svg>
    )
  },
  {
    id: 'barbearia',
    title: 'Barbearia',
    description: 'Agendamentos automáticos, controle de profissionais e pagamentos rápidos diretamente pelo celular.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3"></circle>
        <circle cx="6" cy="18" r="3"></circle>
        <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
        <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
        <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
      </svg>
    )
  },
  {
    id: 'petshop',
    title: 'Pet Shop',
    description: 'Controle de banho e tosa, histórico de pets e avisos automáticos para os donos buscarem seus animais.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21c-5 0-9-4-9-9 0-3 2-6 5-8l1-1 1 1c2 2 4 2 6 0l1-1 1 1c3 2 5 5 5 8 0 5-4 9-9 9z"></path>
      </svg>
    )
  },
  {
    id: 'advocacia',
    title: 'Clínica de Advocacia',
    description: 'Triagem inicial de clientes, agendamento de consultas jurídicas e envio seguro de documentos básicos.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    )
  },
  {
    id: 'psicologia',
    title: 'Clínica de Psicólogo',
    description: 'Agenda sigilosa, lembretes amigáveis e cobranças discretas integradas ao ambiente de terapia.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h4l3-9 5 18 3-9h5"></path>
      </svg>
    )
  }
];

export default function Catalog() {
  return (
    <section className={styles.catalog} id="servicos">
      <div className={styles.header}>
        <h2 className={`${styles.title} gradient-text`}>Nossas Soluções</h2>
        <p className={styles.subtitle}>
          Produtos de software moldados perfeitamente para as necessidades específicas do seu negócio.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <div className={`${styles.card} fade-in`} style={{ animationDelay: `${index * 0.1}s` }} key={service.id}>
            <div className={styles.iconWrapper}>
              {service.icon}
            </div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.cardDesc}>{service.description}</p>
            <Link href={`#${service.id}`} className={styles.cardLink}>
              Saber mais <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
