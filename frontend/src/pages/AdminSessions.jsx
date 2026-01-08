import { useState, useEffect } from 'react';
import api from '../services/api';

const AdminSessions = () => {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const { data } = await api.get('/sessions');
                setSessions(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchSessions();
    }, []);

    return (
        <div>
            <h2>Planification des Sessions</h2>
            <div className="grid">
                {sessions.map(s => (
                    <div key={s.id} className="card">
                        <h3>{s.training_title}</h3>
                        <p><strong>Formateur:</strong> {s.trainer_name || 'Non assigné'}</p>
                        <p><strong>Entreprise:</strong> {s.company_name || 'Aucune'}</p>
                        {/* Dates rendering logic here */}
                    </div>
                ))}
                {sessions.length === 0 && <p>Aucune session planifiée.</p>}
            </div>
        </div>
    );
};
export default AdminSessions;
