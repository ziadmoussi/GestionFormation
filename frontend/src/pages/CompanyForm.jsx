import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { Save, X, Building2, MapPin, Phone, Mail, Globe } from 'lucide-react';

const InputGroup = ({ label, icon: Icon, children }) => (
    <div className="form-group" style={{ marginBottom: '1.25rem' }}>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <Icon size={14} /> {label}
        </label>
        {children}
    </div>
);

const CompanyForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [formData, setFormData] = useState({ name: '', address: '', phone: '', email: '', url: '' });

    useEffect(() => {
        if (isEditing) {
            fetchCompany();
        }
    }, [id]);

    const fetchCompany = async () => {
        try {
            const { data } = await api.get('/companies');
            const found = data.find(c => c.id == id);
            if (found) {
                setFormData({
                    ...found,
                    name: found.nom || found.name || '',
                    address: found.adresse || found.address || '',
                    phone: found.telephone || found.phone || '',
                    email: found.email || '',
                    url: found.url || ''
                });
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Mapping for backend Option B
            const dataToSend = {
                ...formData,
                nom: formData.name,
                adresse: formData.address,
                telephone: formData.phone
            };

            if (isEditing) {
                await api.put(`/companies/${id}`, dataToSend);
            } else {
                await api.post('/companies', dataToSend);
            }
            navigate('/dashboard/companies');
        } catch (error) {
            alert('Erreur: ' + (error.response?.data?.message || 'Erreur inconnue'));
        }
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                        {isEditing ? 'Modifier l\'Entreprise' : 'Nouveau Partenaire'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Enregistrez les coordonnées de votre client ou partenaire.</p>
                </div>
                <button type="button" onClick={() => navigate('/dashboard/companies')} className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                    <X size={20} /> Annuler
                </button>
            </div>

            <div className="glass-card">
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Nom de l'entreprise" icon={Building2}>
                                <input className="premium-input" value={formData.name} onChange={e => handleChange('name', e.target.value)} required placeholder="Ex: Google France" />
                            </InputGroup>
                        </div>

                        <InputGroup label="Email de contact" icon={Mail}>
                            <input className="premium-input" value={formData.email} onChange={e => handleChange('email', e.target.value)} type="email" placeholder="contact@entreprise.com" />
                        </InputGroup>

                        <InputGroup label="Téléphone" icon={Phone}>
                            <input className="premium-input" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="01 23 45 67 89" />
                        </InputGroup>

                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Site Web" icon={Globe}>
                                <input className="premium-input" value={formData.url} onChange={e => handleChange('url', e.target.value)} placeholder="https://www.exemple.com" />
                            </InputGroup>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Adresse Postale" icon={MapPin}>
                                <input className="premium-input" value={formData.address} onChange={e => handleChange('address', e.target.value)} placeholder="123 rue de la Paix, Paris" />
                            </InputGroup>
                        </div>
                    </div>

                    <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="submit" className="btn-premium btn-premium-primary" style={{ padding: '0.8rem 2.5rem' }}>
                            <Save size={20} /> {isEditing ? 'Mettre à jour' : 'Ajouter le partenaire'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CompanyForm;
