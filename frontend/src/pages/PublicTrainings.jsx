import { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, Filter, BookOpen, Clock, MapPin, Euro, ChevronRight, Sparkles } from 'lucide-react';

const PublicTrainings = () => {
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        fetchTrainings();
    }, []);

    const fetchTrainings = async () => {
        try {
            const { data } = await api.get('/trainings');
            setTrainings(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const categories = ['All', ...new Set(trainings.map(t => t.category || t.categorie).filter(Boolean))];

    const filteredTrainings = trainings.filter(t => {
        const title = (t.title || t.titre || '').toLowerCase();
        const matchesSearch = title.includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || (t.category || t.categorie) === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="loader"></div>
        </div>
    );

    return (
        <div className="page-container" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header Section */}
            <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Nos Programmes d'Excellence
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                    Propulsez votre carrière avec nos formations intensives guidées par des experts du secteur.
                </p>
            </div>

            {/* Filters Bar */}
            <div className="glass-card" style={{ marginBottom: '3rem', padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
                    <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input
                        className="premium-input"
                        style={{ paddingLeft: '3rem' }}
                        placeholder="Rechercher une formation..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`btn-premium ${selectedCategory === cat ? 'btn-premium-primary' : ''}`}
                            style={{
                                padding: '0.6rem 1.2rem',
                                background: selectedCategory === cat ? undefined : 'rgba(255,255,255,0.05)',
                                fontSize: '0.85rem'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid display */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                {filteredTrainings.map((t) => (
                    <div key={t.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0', overflow: 'hidden' }}>
                        {/* Card Image Placeholder / Gradient */}
                        <div style={{
                            height: '160px',
                            background: `linear-gradient(45deg, var(--primary) 0%, var(--secondary) 100%)`,
                            opacity: 0.8,
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <BookOpen size={48} color="white" style={{ opacity: 0.5 }} />
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                                <span className="badge badge-info" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', border: 'none', color: 'white' }}>
                                    {t.category || t.categorie}
                                </span>
                            </div>
                        </div>

                        <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-main)' }}>{t.title || t.titre}</h3>

                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.6', flex: 1 }}>
                                {t.objectives ? (t.objectives.substring(0, 120) + (t.objectives.length > 120 ? '...' : '')) : 'Découvrez les fondamentaux et les techniques avancées de ce programme complet.'}
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Clock size={16} color="var(--primary)" />
                                    <span>{t.hours || t.nb_heures} Heures</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <MapPin size={16} color="var(--secondary)" />
                                    <span>{t.city || 'Distance'}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Investissement</span>
                                    <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                        {t.cost || t.cout}<span style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>€</span>
                                    </span>
                                </div>
                                <button className="btn-premium btn-premium-primary" style={{ padding: '0.8rem 1.5rem' }}>
                                    S'inscrire <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredTrainings.length === 0 && (
                <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                    <Sparkles size={64} style={{ opacity: 0.1, marginBottom: '1.5rem' }} />
                    <h3 style={{ color: 'var(--text-secondary)' }}>Aucune formation ne correspond à votre recherche.</h3>
                    <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="btn-premium" style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                        Réinitialiser les filtres
                    </button>
                </div>
            )}
        </div>
    );
};

export default PublicTrainings;
