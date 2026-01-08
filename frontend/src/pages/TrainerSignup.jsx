import { useState } from 'react';
import api from '../services/api';

const TrainerSignup = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        first_name: '',
        last_name: '',
        phone: '',
        skills: '',
        remarks: ''
    });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/trainers/register', formData);
            setMessage('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        } catch (error) {
            setMessage('Erreur : ' + (error.response?.data?.message || 'Inconnue'));
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
                <h2>Devenir Formateur</h2>
                {message && <p>{message}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" name="email" type="email" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Mot de passe</label>
                        <input className="form-input" name="password" type="password" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Prénom</label>
                        <input className="form-input" name="first_name" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Nom</label>
                        <input className="form-input" name="last_name" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Téléphone</label>
                        <input className="form-input" name="phone" onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Compétences (Tags)</label>
                        <input className="form-input" name="skills" placeholder="Ex: React, Node.js, Agile" onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn-primary">S'inscrire</button>
                </form>
            </div>
        </div>
    );
};

export default TrainerSignup;
