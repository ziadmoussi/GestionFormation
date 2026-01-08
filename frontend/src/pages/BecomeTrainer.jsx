import { useNavigate } from 'react-router-dom';
import { Send, Star, Users, Briefcase, Zap, CheckCircle2 } from 'lucide-react';

const BecomeTrainer = () => {
    const navigate = useNavigate();

    const benefits = [
        { icon: Star, title: "Expertise Reconnue", desc: "Partagez votre savoir avec une communauté passionnée et boostez votre autorité." },
        { icon: Users, title: "Réseau Actif", desc: "Connectez-vous avec des centaines de professionnels et d'entreprises innovantes." },
        { icon: Zap, title: "Outils Modernes", desc: "Utilisez notre plateforme intuitive pour gérer vos sessions et vos supports." },
        { icon: Briefcase, title: "Opportunités Pro", desc: "Accédez à de nouveaux projets et développez votre activité de freelance." }
    ];

    return (
        <div className="page-container" style={{ padding: '0 2rem 5rem' }}>
            {/* Hero Section */}
            <div style={{
                textAlign: 'center',
                padding: '6rem 0',
                background: 'radial-gradient(circle at 50% 100%, rgba(236, 72, 153, 0.1), transparent 50%)'
            }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #fff 0%, var(--text-secondary) 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Devenez un Mentor d'Élite
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                    Rejoignez notre pool de formateurs d'exception et participez à la formation des leaders de demain.
                </p>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Benefits Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="glass-card" style={{ padding: '2.5rem' }}>
                            <div style={{
                                width: '50px', height: '50px', borderRadius: '12px',
                                background: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1.5rem'
                            }}>
                                <benefit.icon size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{benefit.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{benefit.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Application Section */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Prêt à franchir le pas ?</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                            Nous recherchons des profils experts en Développement, Data, Design et Management.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <CheckCircle2 color="var(--success)" size={24} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)' }}>Processus de sélection simple</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Un entretien technique et une démonstration pédagogique.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <CheckCircle2 color="var(--success)" size={24} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)' }}>Rémunération Attractive</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Des tarifs compétitifs basés sur votre expertise terrain.</p>
                                </div>
                            </div>
                        </div>

                        <button className="btn-premium btn-premium-primary" style={{ padding: '1rem 2.5rem' }}>
                            Postuler maintenant <Send size={20} />
                        </button>
                    </div>

                    <div className="glass-card" style={{ padding: '3rem' }}>
                        <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>Contact direct</h3>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Candidature envoyée !'); }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Nom Complet</label>
                                <input className="premium-input" placeholder="Ex: Jean Dupont" required />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Expertise Principale</label>
                                <input className="premium-input" placeholder="Ex: React & TypeScript" required />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Motivation</label>
                                <textarea className="premium-input" placeholder="Dites-nous pourquoi vous voulez enseigner..." />
                            </div>
                            <button type="submit" className="btn-premium btn-premium-primary" style={{ width: '100%', padding: '1rem' }}>
                                Envoyer ma candidature
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BecomeTrainer;
