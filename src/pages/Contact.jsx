import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Wire up your backend or Formspree here
    setSent(true);
  }

  return (
    <>
      <section className="hero" style={{ minHeight: '36vh' }}>
        <div className="hero__content">
          <h1>Contact</h1>
          <p>Une question, une commande sur mesure ? Nous sommes là.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'flex-start' }}>

            <div>
              <h2>Nous joindre</h2>
              <hr className="divider" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.5rem' }}>
                {[
                  { icon: '📧', label: 'E-mail', value: 'hallo@gaiabloemen.be' },
                  { icon: '📍', label: 'Localisation', value: 'Belgique' },
                  { icon: '🕐', label: 'Disponibilité', value: 'Lun–Ven : 9h – 17h' },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.4rem', lineHeight: 1.2 }}>{icon}</span>
                    <div>
                      <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginBottom: '0.15rem' }}>{label}</p>
                      <p>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>Envoyer un message</h2>
              <hr className="divider" />
              {sent ? (
                <div style={{ marginTop: '1.5rem', padding: '2rem', background: 'var(--bg-alt)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
                  <p style={{ fontSize: '2rem' }}>✅</p>
                  <h3 style={{ marginTop: '0.5rem' }}>Message envoyé !</h3>
                  <p className="text-muted" style={{ marginTop: '0.5rem' }}>Nous vous répondrons dans les plus brefs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }} noValidate>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Nom</label>
                    <input id="name" name="name" type="text" className="form-input" placeholder="Votre nom" required value={form.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">E-mail</label>
                    <input id="email" name="email" type="email" className="form-input" placeholder="votre@email.be" required value={form.email} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message</label>
                    <textarea id="message" name="message" className="form-input" rows={5} placeholder="Écrivez votre message ici..." required value={form.message} onChange={handleChange} style={{ resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Envoyer</button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
