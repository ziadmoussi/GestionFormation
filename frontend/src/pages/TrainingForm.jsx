import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { Save, X, BookOpen, Clock, Tag, CreditCard, Info, FileText, MapPin } from 'lucide-react';

const InputGroup = ({ label, icon: Icon, children }) => (
    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
            <Icon size={14} /> {label}
        </label>
        {children}
    </div>
);

const TrainingForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '', category: '', hours: '', cost: '', objectives: '', program: '', city: ''
    });

    useEffect(() => {
        if (isEditing) {
            fetchTraining();
        }
    }, [id]);

    const fetchTraining = async () => {
        try {
            const response = await api.get(`/trainings/${id}`);
            const found = response.data;
            setFormData({
                ...found,
                title: found.titre || found.title || '',
                category: found.categorie || found.category || '',
                hours: found.nb_heures || found.hours || '',
                cost: found.cout || found.cost || '',
                objectives: found.objectives || '',
                program: found.program || '',
                city: found.city || ''
            });
        } catch (error) {
            try {
                const { data } = await api.get('/trainings');
                const found = data.find(t => t.id == id);
                if (found) {
                    setFormData({
                        ...found,
                        title: found.titre || found.title || '',
                        category: found.categorie || found.category || '',
                        hours: found.nb_heures || found.hours || '',
                        cost: found.cout || found.cost || '',
                        objectives: found.objectives || '',
                        program: found.program || '',
                        city: found.city || ''
                    });
                }
            } catch (e) {
                console.error("Error finding training:", e);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Mapping for backend
            const payload = {
                titre: formData.title,
                categorie: formData.category,
                nb_heures: formData.hours,
                cout: formData.cost,
                objectives: formData.objectives,
                program: formData.program,
                city: formData.city
            };

            console.log('Submitting training with payload:', payload);

            if (isEditing) {
                await api.put(`/trainings/${id}`, payload);
            } else {
                const response = await api.post('/trainings', payload);
                console.log('Training created:', response.data);
            }
            navigate('/dashboard/trainings');
        } catch (error) {
            console.error('Error submitting training:', error);
            console.error('Error response:', error.response);
            alert('Erreur: ' + (error.response?.data?.message || error.message || 'Erreur inconnue'));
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
                        {isEditing ? 'Éditer la Formation' : 'Nouvelle Formation'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Définissez les détails de votre programme pédagogique.</p>
                </div>
                <button type="button" onClick={() => navigate('/dashboard/trainings')} className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                    <X size={20} /> Annuler
                </button>
            </div>

            <div className="glass-card">
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Nom de la formation" icon={BookOpen}>
                                <input
                                    className="premium-input"
                                    style={{ fontSize: '1.1rem', fontWeight: '600' }}
                                    value={formData.title}
                                    onChange={e => handleChange('title', e.target.value)}
                                    required
                                    placeholder="Ex: Expert React & Node.js"
                                />
                            </InputGroup>
                        </div>

                        <InputGroup label="Catégorie" icon={Tag}>
                            <input className="premium-input" value={formData.category} onChange={e => handleChange('category', e.target.value)} placeholder="Ex: Développement Web" />
                        </InputGroup>

                        <InputGroup label="Ville" icon={MapPin}>
                            <input className="premium-input" value={formData.city} onChange={e => handleChange('city', e.target.value)} placeholder="Ex: Paris, Lyon, Marseille" />
                        </InputGroup>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <InputGroup label="Durée (h)" icon={Clock}>
                                <input type="number" className="premium-input" value={formData.hours} onChange={e => handleChange('hours', e.target.value)} placeholder="35" />
                            </InputGroup>
                            <InputGroup label="Coût (€)" icon={CreditCard}>
                                <input type="number" className="premium-input" value={formData.cost} onChange={e => handleChange('cost', e.target.value)} placeholder="1200" />
                            </InputGroup>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Objectifs de la formation" icon={Info}>
                                <textarea
                                    className="premium-input"
                                    value={formData.objectives}
                                    onChange={e => handleChange('objectives', e.target.value)}
                                    rows="3"
                                    placeholder="Quels sont les acquis attendus ?"
                                />
                            </InputGroup>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <InputGroup label="Programme détaillé" icon={FileText}>
                                <textarea
                                    className="premium-input"
                                    value={formData.program}
                                    onChange={e => handleChange('program', e.target.value)}
                                    rows="6"
                                    placeholder="Détaillez le planning par jour ou par module..."
                                />
                            </InputGroup>
                        </div>
                    </div>

                    <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="submit" className="btn-premium btn-premium-primary" style={{ padding: '0.8rem 2.5rem' }}>
                            <Save size={20} /> {isEditing ? 'Mettre à jour' : 'Enregistrer la formation'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TrainingForm;
