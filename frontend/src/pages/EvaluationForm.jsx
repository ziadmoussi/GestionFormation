import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';

const EvaluationForm = () => {
    const [searchParams] = useSearchParams();
    // In a real app, enrollment_id would probably come from a secure link or logged-in user context
    const enrollmentId = searchParams.get('enrollment_id') || '';

    const [formData, setFormData] = useState({
        enrollment_id: enrollmentId,
        pedagogical_rating: 5,
        pace_rating: 5,
        material_rating: 5,
        mastery_rating: 5,
        comment: ''
    });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/evaluations', formData);
            setMessage('Merci pour votre évaluation !');
        } catch (error) {
            setMessage('Erreur lors de l\'envoi.');
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
                <h2>Évaluation de la formation</h2>
                {message && <div style={{ marginBottom: '1rem', color: message.includes('Merci') ? 'green' : 'red' }}>{message}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">ID Inscription (Test)</label>
                        <input
                            className="form-input"
                            value={formData.enrollment_id}
                            onChange={(e) => setFormData({ ...formData, enrollment_id: e.target.value })}
                            required
                        />
                    </div>

                    {['pedagogical', 'pace', 'material', 'mastery'].map((type) => (
                        <div className="form-group" key={type}>
                            <label className="form-label">Note {type} (1-5)</label>
                            <input
                                type="number"
                                min="1" max="5"
                                className="form-input"
                                value={formData[`${type}_rating`]}
                                onChange={(e) => setFormData({ ...formData, [`${type}_rating`]: parseInt(e.target.value) })}
                            />
                        </div>
                    ))}

                    <div className="form-group">
                        <label className="form-label">Commentaire</label>
                        <textarea
                            className="form-input"
                            value={formData.comment}
                            onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                            rows="4"
                        />
                    </div>
                    <button type="submit" className="btn-primary">Envoyer</button>
                </form>
            </div>
        </div>
    );
};

export default EvaluationForm;
