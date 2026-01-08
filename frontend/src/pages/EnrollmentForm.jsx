import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';

const EnrollmentForm = () => {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id');

    const [formData, setFormData] = useState({
        session_id: sessionId || '',
        first_name: '',
        last_name: '',
        dob: '',
        city: '',
        email: '',
        phone: ''
    });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/enrollments', formData);
            setMessage('Inscription réussie !');
        } catch (error) {
            setMessage('Erreur lors de l\'inscription.');
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
                <h2>Inscription à une formation</h2>
                {message && <div style={{ marginBottom: '1rem', color: message.includes('réussie') ? 'green' : 'red' }}>{message}</div>}
                <form onSubmit={handleSubmit}>
                    {/* Add form fields for first_name, last_name, etc. */}
                    <div className="form-group">
                        <label className="form-label">Prénom</label>
                        <input
                            className="form-input"
                            value={formData.first_name}
                            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                            required
                        />
                    </div>
                    {/* ... simplified for brevity ... */}
                    <div className="form-group">
                        <label className="form-label">Nom</label>
                        <input
                            className="form-input"
                            value={formData.last_name}
                            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-input"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">ID Session</label>
                        <input
                            className="form-input"
                            value={formData.session_id}
                            onChange={(e) => setFormData({ ...formData, session_id: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">S'inscrire</button>
                </form>
            </div>
        </div>
    );
};

export default EnrollmentForm;
