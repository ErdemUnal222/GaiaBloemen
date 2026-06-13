import { useState } from 'react';

const QUESTIONS = [
  {
    q: 'Combien de temps durent les fleurs séchées ?',
    a: 'Bien conservées — à l\'abri de la lumière directe et de l\'humidité — les fleurs séchées restent belles pendant 1 à 3 ans. Certaines espèces comme la lavande ou le pampas tiennent encore plus longtemps.',
  },
  {
    q: 'Puis-je commander un bouquet sur mesure ?',
    a: 'Absolument. Contactez-nous via le formulaire et indiquez vos préférences de couleurs, l\'occasion et votre budget. Nous vous ferons une proposition personnalisée.',
  },
  {
    q: 'Livrez-vous en dehors de la Belgique ?',
    a: 'Pour le moment, nous livrons uniquement en Belgique. Si vous êtes aux Pays-Bas ou dans un pays voisin, envoyez-nous un message — nous verrons ce qui est possible.',
  },
  {
    q: 'Comment entretenir les fleurs séchées ?',
    a: 'Ne les mettez pas dans l\'eau. Évitez la lumière directe du soleil et les pièces humides comme la salle de bain. Dépoussiérez doucement avec un sèche-cheveux en position froid et basse vitesse.',
  },
  {
    q: 'Vos produits sont-ils adaptés comme cadeaux ?',
    a: 'Tout à fait. Nous proposons un emballage cadeau et pouvons ajouter un message personnalisé. Idéal pour un anniversaire, une pendaison de crémaillère ou simplement comme attention.',
  },
  {
    q: 'Puis-je récupérer ma commande sur place ?',
    a: 'Oui, le retrait est possible sur rendez-vous. Contactez-nous pour convenir d\'un moment.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>{q}</span>
        <span style={{
          fontSize: '1.2rem', color: 'var(--color-wine)',
          transform: open ? 'rotate(45deg)' : 'none',
          transition: 'transform 0.2s',
        }} aria-hidden="true">+</span>
      </button>
      {open && <div className="faq-answer"><p>{a}</p></div>}
    </div>
  );
}

export default function FAQ() {
  return (
    <>
      <section className="hero" style={{ minHeight: '36vh' }}>
        <div className="hero__content">
          <h1>Questions fréquentes</h1>
          <p>Votre question n'est pas là ? Contactez-nous directement.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          {QUESTIONS.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
      </section>
    </>
  );
}
