import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Plus, Trash2, Globe, ExternalLink, Edit2, Building2, MapPin, Phone, Mail } from 'lucide-react';

const AdminCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const { data } = await api.get('/companies');
            setCompanies(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer cette entreprise ?')) {
            try {
                // await api.delete(`/companies/${id}`); 
                alert("Suppression non implémentée côté back pour le moment");
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div className="page-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Partenaires Entreprises</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Gérez vos relations avec les entreprises et clients.</p>
                </div>
                <button
                    className="btn-premium btn-premium-primary"
                    onClick={() => navigate('/dashboard/companies/new')}
                >
                    <Plus size={20} />
                    Nouvelle entreprise
                </button>
            </div>

            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Entreprise</th>
                                <th>Localisation</th>
                                <th>Coordonnées</th>
                                <th>Site Web</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {companies.map(c => (
                                <tr key={c.id}>
                                    <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)' }}>
                                                <Building2 size={18} />
                                            </div>
                                            {c.nom || c.name}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                            <MapPin size={14} />
                                            {c.adresse || c.address || 'N/A'}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <Mail size={12} style={{ color: 'var(--text-muted)' }} /> {c.email || 'N/A'}
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <Phone size={12} /> {c.telephone || c.phone || 'N/A'}
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {(c.url) ? (
                                            <a
                                                href={c.url.startsWith('http') ? c.url : `https://${c.url}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn-premium"
                                                style={{ fontSize: '0.7rem', padding: '0.4rem 0.8rem', background: 'rgba(14, 165, 233, 0.1)', color: 'var(--info)', textDecoration: 'none' }}
                                            >
                                                <Globe size={14} /> Visiter
                                            </a>
                                        ) : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Aucun site</span>}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => navigate(`/dashboard/companies/edit/${c.id}`)}
                                                className="btn-premium"
                                                style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', color: 'var(--primary)' }}
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(c.id)} className="btn-premium" style={{ padding: '8px', background: 'rgba(244,63,94,0.1)', color: 'var(--danger)' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {companies.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                                        <Building2 size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                                        <p>Aucune entreprise partenaire enregistrée.</p>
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

export default AdminCompanies;
