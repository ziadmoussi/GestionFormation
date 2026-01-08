import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Plus, Edit2, Trash2, BookOpen, Clock, Euro } from 'lucide-react';

const AdminTrainings = () => {
    const [trainings, setTrainings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTrainings();
    }, []);

    const fetchTrainings = async () => {
        try {
            const { data } = await api.get('/trainings');
            setTrainings(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer cette formation ?')) {
            try {
                await api.delete(`/trainings/${id}`);
                fetchTrainings();
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div className="page-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Gestion des Formations</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Consultez et gérez vos programmes de formation.</p>
                </div>
                <button
                    className="btn-premium btn-premium-primary"
                    onClick={() => navigate('/dashboard/trainings/new')}
                >
                    <Plus size={20} />
                    Ajouter une formation
                </button>
            </div>

            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Titre</th>
                                <th>Catégorie</th>
                                <th>Durée</th>
                                <th>Investissement</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trainings.map(t => (
                                <tr key={t.id}>
                                    <td style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                                                <BookOpen size={18} />
                                            </div>
                                            {t.titre || t.title}
                                        </div>
                                    </td>
                                    <td><span className="badge badge-info">{t.categorie || t.category || 'N/A'}</span></td>
                                    <td style={{ color: 'var(--text-secondary)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Clock size={16} />
                                            {t.nb_heures || t.hours}h
                                        </div>
                                    </td>
                                    <td style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Euro size={16} style={{ color: 'var(--success)' }} />
                                            {t.cout || t.cost}
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => navigate(`/dashboard/trainings/edit/${t.id}`)}
                                                className="btn-premium"
                                                style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', color: 'var(--primary)' }}
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(t.id)}
                                                className="btn-premium"
                                                style={{ padding: '8px', background: 'rgba(244,63,94,0.1)', color: 'var(--danger)' }}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {trainings.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                                        <BookOpen size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                                        <p>Aucune formation disponible pour le moment.</p>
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

export default AdminTrainings;
