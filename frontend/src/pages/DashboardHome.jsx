import { useState, useEffect } from 'react';
import api from '../services/api';
import { BookOpen, Users, Building2, TrendingUp, Calendar, ArrowRight, Sparkles, Plus } from 'lucide-react';

const DashboardHome = () => {
    const [stats, setStats] = useState({ trainings: 0, trainers: 0, companies: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [tr, tn, comp] = await Promise.all([
                    api.get('/trainings'),
                    api.get('/trainers'),
                    api.get('/companies')
                ]);
                setStats({
                    trainings: tr.data.length,
                    trainers: tn.data.length,
                    companies: comp.data.length
                });
            } catch (error) {
                console.error("Error fetching stats:", error);
            }
        };
        fetchStats();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color, gradient }) => (
        <div className="glass-card" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: gradient,
                opacity: 0.1,
                borderRadius: '50%',
                filter: 'blur(20px)'
            }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{
                    padding: '12px',
                    borderRadius: '16px',
                    background: color,
                    color: 'white',
                    boxShadow: `0 8px 16px ${color}44`
                }}>
                    <Icon size={24} />
                </div>
                <div style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Ce mois
                </div>
            </div>

            <div>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>{title}</h4>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.03em' }}>{value}</span>
                    <TrendingUp size={16} style={{ color: 'var(--success)' }} />
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Ravi de vous revoir ! 🚀
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Voici l'état actuel de votre centre de formation.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                <StatCard
                    title="Formations Actives"
                    value={stats.trainings}
                    icon={BookOpen}
                    color="var(--primary)"
                    gradient="linear-gradient(135deg, var(--primary), #4f46e5)"
                />
                <StatCard
                    title="Formateurs Experts"
                    value={stats.trainers}
                    icon={Users}
                    color="var(--secondary)"
                    gradient="linear-gradient(135deg, var(--secondary), #be185d)"
                />
                <StatCard
                    title="Entreprises Partenaires"
                    value={stats.companies}
                    icon={Building2}
                    color="var(--accent)"
                    gradient="linear-gradient(135deg, var(--accent), #d97706)"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Activités récentes</h3>
                        <button className="btn-premium" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)' }}>
                            Tout voir <ArrowRight size={14} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Calendar size={18} style={{ color: 'var(--text-muted)' }} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ margin: 0, fontWeight: '600' }}>Nouvelle formation enregistrée</p>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Il y a 2 heures</p>
                                </div>
                                <span className="badge badge-info">Système</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card" style={{ background: 'linear-gradient(135deg, var(--primary-glow), transparent)', border: '1px solid var(--primary-glow)' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Sparkles size={20} style={{ color: 'var(--accent)' }} /> Actions rapides
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button className="btn-premium btn-premium-primary" style={{ justifyContent: 'flex-start', padding: '1rem' }}>
                            <Plus size={20} /> Programmer une session
                        </button>
                        <button className="btn-premium" style={{ justifyContent: 'flex-start', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                            <Users size={20} /> Inviter un formateur
                        </button>
                        <button className="btn-premium" style={{ justifyContent: 'flex-start', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                            <Building2 size={20} /> Nouvelle entreprise
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
