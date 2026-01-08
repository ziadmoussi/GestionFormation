import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const userData = await login(email, password);
            if (userData.role) navigate('/dashboard');
            else navigate('/');
        } catch (err) {
            setError(err || "Email ou mot de passe incorrect");
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent), radial-gradient(circle at bottom left, rgba(236, 72, 153, 0.1), transparent)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Blobs */}
            <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.1, top: '-10%', left: '-10%', animation: 'float 20s infinite linear' }}></div>
            <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'var(--secondary)', filter: 'blur(80px)', opacity: 0.05, bottom: '-5%', right: '-5%' }}></div>

            <div className="glass-card" style={{ width: '90%', maxWidth: '420px', padding: '3rem 2.5rem', animation: 'fadeIn 0.6s ease-out' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '60px', height: '60px', borderRadius: '18px',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 10px 20px var(--primary-glow)'
                    }}>
                        <Sparkles size={32} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Bienvenue</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Connectez-vous pour gérer vos formations.</p>
                </div>

                {error && (
                    <div className="badge badge-danger" style={{ width: '100%', padding: '0.75rem', textAlign: 'center', marginBottom: '1.5rem', borderRadius: '12px' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            <Mail size={14} /> Email
                        </label>
                        <input
                            type="email"
                            className="premium-input"
                            placeholder="votre@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group" style={{ marginBottom: '2rem' }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            <Lock size={14} /> Mot de passe
                        </label>
                        <input
                            type="password"
                            className="premium-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-premium btn-premium-primary" style={{ width: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', gap: '0.75rem', fontSize: '1.05rem' }}>
                        <LogIn size={20} />
                        Se connecter
                    </button>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Mot de passe oublié ? <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Réinitialiser</a>
                        </p>
                    </div>
                </form>
            </div>

            <style>{`
                @keyframes float {
                    0% { transform: translate(0, 0); }
                    50% { transform: translate(10%, 10%); }
                    100% { transform: translate(0, 0); }
                }
            `}</style>
        </div>
    );
};

export default LoginPage;
