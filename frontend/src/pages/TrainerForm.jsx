import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { Save, X, Mail, Lock, User, Phone, Sparkles, MessageCircle } from 'lucide-react';

const InputGroup = ({ label, icon: Icon, children }) => (
    <div className="form-group" style={{ marginBottom: '1.25rem' }}>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <Icon size={14} /> {label}
        </label>
        {children}
    </div>
);

const TrainerForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        email: '', password: '', first_name: '', last_name: '', phone: '', skills: '', remarks: ''
    });

    useEffect(() => {
        if (isEditing) {
            fetchTrainer();
        }
    }, [id]);

    const fetchTrainer = async () => {
        try {
            const { data } = await api.get('/trainers');
            const found = data.find(t => t.id == id);
            if (found) {
                setFormData({
                    ...found,
                    first_name: found.prenom || found.first_name || '',
                    last_name: found.nom || found.last_name || '',
                    skills: found.competence || found.skills || '',
                    remarks: found.specialite || found.remarks || '',
                    email: found.email || '',
                    password: ''
                });
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                const dataToSend = {
                    ...formData,
                    prenom: formData.first_name,
                    nom: formData.last_name,
                    competence: formData.skills,
                    specialite: formData.remarks
                };
                if (!dataToSend.password) delete dataToSend.password;
                await api.put(`/trainers/${id}`, dataToSend);
            } else {
                await api.post('/trainers', formData);
            }
            navigate('/dashboard/trainers');
        } catch (error) {
            alert('Erreur: ' + (error.response?.data?.message || 'Erreur inconnue'));
        }
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="page-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                        {isEditing ? 'Éditer le Formateur' : 'Nouveau Formateur'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Configurez le profil et les accès du formateur.</p>
                </div>
                <button type="button" onClick={() => navigate('/dashboard/trainers')} className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                    <X size={20} /> Annuler
                </button>
            </div>

            <div className="glass-card">
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <InputGroup label="Expertise & Compétences" icon={Sparkles}>
                            <input className="premium-input" value={formData.skills} onChange={e => handleChange('skills', e.target.value)} placeholder="Ex: React, UX/UI, Cloud..." />
                        </InputGroup>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <InputGroup label="Prénom" icon={User}>
                                <input className="premium-input" value={formData.first_name} onChange={e => handleChange('first_name', e.target.value)} required />
                            </InputGroup>
                            <InputGroup label="Nom" icon={User}>
                                <input className="premium-input" value={formData.last_name} onChange={e => handleChange('last_name', e.target.value)} required />
                            </InputGroup>
                        </div>

                        <InputGroup label="Email (Identifiant)" icon={Mail}>
                            <input className="premium-input" type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} required disabled={isEditing} />
                        </InputGroup>

                        <InputGroup label={isEditing ? "Nouveau mot de passe" : "Mot de passe"} icon={Lock}>
                            <input className="premium-input" type="password" value={formData.password} onChange={e => handleChange('password', e.target.value)} required={!isEditing} placeholder={isEditing ? "Laisser vide pour garder l'actuel" : ""} />
                        </InputGroup>

                        <InputGroup label="Téléphone" icon={Phone}>
                            <input className="premium-input" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} />
                        </InputGroup>

                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Remarques pédagogiques" icon={MessageCircle}>
                                <textarea className="premium-input" value={formData.remarks} onChange={e => handleChange('remarks', e.target.value)} rows="4" />
                            </InputGroup>
                        </div>
                    </div>

                    <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="submit" className="btn-premium btn-premium-primary" style={{ padding: '0.8rem 2.5rem' }}>
                            <Save size={20} /> {isEditing ? 'Mettre à jour le profil' : 'Créer le compte formateur'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TrainerForm;
