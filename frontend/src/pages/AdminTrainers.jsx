import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Plus, Trash2, Mail, Edit2, User, Sparkles, Users } from 'lucide-react';

const AdminTrainers = () => {
    const [trainers, setTrainers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTrainers();
    }, []);

    const fetchTrainers = async () => {
        try {
            const { data } = await api.get('/trainers');
            setTrainers(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="page-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Gestion des Formateurs</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Gérez votre équipe de formateurs experts.</p>
                </div>
                <button
                    className="btn-premium btn-premium-primary"
                    onClick={() => navigate('/dashboard/trainers/new')}
                >
                    <Plus size={20} />
                    Ajouter un formateur
                </button>
            </div>

            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Formateur</th>
                                <th>Contact</th>
                                <th>Expertise</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trainers.map(t => (
                                <tr key={t.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{
                                                width: '40px', height: '40px', borderRadius: '10px',
                                                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(236, 72, 153, 0.1))',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: 'var(--secondary)', border: '1px solid rgba(236, 72, 153, 0.2)'
                                            }}>
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <p style={{ margin: 0, fontWeight: '700', color: 'var(--text-main)' }}>
                                                    {t.prenom || t.first_name} {t.nom || t.last_name}
                                                </p>
                                                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: #{t.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                            <Mail size={16} />
                                            {t.email}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                            {(t.competence || t.skills || 'Généraliste').split(',').map((skill, idx) => (
                                                <span key={idx} className="badge badge-info" style={{ fontSize: '0.7rem' }}>
                                                    {skill.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => navigate(`/dashboard/trainers/edit/${t.id}`)}
                                                className="btn-premium"
                                                style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', color: 'var(--primary)' }}
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="btn-premium" style={{ padding: '8px', background: 'rgba(244,63,94,0.1)', color: 'var(--danger)' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {trainers.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                                        <Users size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                                        <p>Aucun formateur enregistré.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminTrainers;
