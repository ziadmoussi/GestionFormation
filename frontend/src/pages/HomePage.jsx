import { Link } from 'react-router-dom';
import { BookOpen, Users, Award, ChevronRight, Zap, Target, Star, PlayCircle } from 'lucide-react';

const HomePage = () => {
    return (
        <div className="page-container" style={{ overflow: 'hidden' }}>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                padding: '120px 0 160px',
                background: 'radial-gradient(circle at 50% 100%, rgba(99, 102, 241, 0.15), transparent 50%)',
                textAlign: 'center',
                overflow: 'hidden'
            }}>
                {/* Background decorative elements */}
                <div style={{ position: 'absolute', top: '10%', right: '-5%', width: '400px', height: '400px', background: 'var(--primary)', filter: 'blur(120px)', opacity: 0.1, borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: '300px', height: '300px', background: 'var(--secondary)', filter: 'blur(100px)', opacity: 0.08, borderRadius: '50%' }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
                    <div className="badge badge-info" style={{ marginBottom: '1.5rem', padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
                        <Zap size={14} style={{ marginRight: '0.5rem' }} /> Plateforme de formation N°1
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                        marginBottom: '1.5rem',
                        lineHeight: '1.1',
                        background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 800
                    }}>
                        Élevez votre potentiel<br />
                        <span style={{
                            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>Maîtrisez demain.</span>
                    </h1>

                    <p style={{
                        fontSize: '1.25rem',
                        marginBottom: '3.5rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '800px',
                        marginInline: 'auto',
                        lineHeight: '1.6'
                    }}>
                        Découvrez des programmes de formation d'élite conçus par des leaders de l'industrie.
                        Rejoignez une communauté de 10,000+ professionnels en pleine ascension.
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/trainings" className="btn-premium btn-premium-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
                            Explorer le Catalogue <ChevronRight size={20} />
                        </Link>
                        <Link to="/login" className="btn-premium" style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--border)',
                            padding: '1.2rem 2.5rem',
                            fontSize: '1.1rem'
                        }}>
                            Espace Apprenant <PlayCircle size={20} />
                        </Link>
                    </div>

                    {/* Feature badges */}
                    <div style={{
                        marginTop: '5rem',
                        display: 'flex',
                        justifyItems: 'center',
                        justifyContent: 'center',
                        gap: '3rem',
                        flexWrap: 'wrap',
                        opacity: 0.8
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Star size={18} color="var(--accent)" fill="var(--accent)" />
                            <span>4.9/5 satisfaction client</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Award size={18} color="var(--primary)" />
                            <span>Certifications d'Etat</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Users size={18} color="var(--secondary)" />
                            <span>Experts qualifiés</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features / Cards Section */}
            <section style={{ padding: '100px 0', position: 'relative' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Pourquoi nous choisir ?</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Une méthodologie unique centrée sur la réussite concrète de nos apprenants.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                        <div className="glass-card" style={{ padding: '3rem 2.5rem' }}>
                            <div style={{
                                width: '60px', height: '60px', borderRadius: '18px',
                                background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '2rem'
                            }}>
                                <Target size={30} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Objectifs Précis</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                                Chaque formation est construite autour de compétences métiers immédiatement applicables sur le terrain.
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: '3rem 2.5rem' }}>
                            <div style={{
                                width: '60px', height: '60px', borderRadius: '18px',
                                background: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '2rem'
                            }}>
                                <Zap size={30} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Apprentissage Rapide</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                                Notre pédagogie immersive vous permet de maîtriser de nouveaux outils en un temps record.
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: '3rem 2.5rem' }}>
                            <div style={{
                                width: '60px', height: '60px', borderRadius: '18px',
                                background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '2rem'
                            }}>
                                <Award size={30} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Accompagnement VIP</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                                Vous n'êtes jamais seul. Nos formateurs experts vous guident à chaque étape de votre transformation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials / Trust Section */}
            <section style={{
                padding: '100px 0',
                background: 'rgba(255,255,255,0.01)',
                borderTop: '1px solid var(--border)'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '0.2rem', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '3rem' }}>
                        Leader de la formation professionnelle
                    </p>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '5rem',
                        flexWrap: 'wrap',
                        opacity: 0.3,
                        filter: 'grayscale(100%)'
                    }}>
                        <h3 style={{ fontSize: '2rem' }}>GOOGLE</h3>
                        <h3 style={{ fontSize: '2rem' }}>MICROSOFT</h3>
                        <h3 style={{ fontSize: '2rem' }}>AMAZON</h3>
                        <h3 style={{ fontSize: '2rem' }}>SPOTIFY</h3>
                        <h3 style={{ fontSize: '2rem' }}>NETFLIX</h3>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '100px 2rem' }}>
                <div className="glass-card" style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    padding: '5rem 2rem',
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))',
                    border: '1px solid var(--primary-glow)'
                }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Prêt à transformer votre carrière ?</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                        Inscrivez-vous aujourd'hui et profitez de notre offre découverte pour votre première session.
                    </p>
                    <Link to="/login" className="btn-premium btn-premium-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                        Commençons Ensemble
                    </Link>
                </div>
            </section>

            <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                <p>© 2026 GestionFormation. Tous droits réservés. L'excellence au service de votre avenir.</p>
            </footer>
        </div>
    );
};

export default HomePage;
