import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { LogOut, LayoutDashboard, Sparkles, BookOpen, UserCheck } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px var(--primary-glow)'
                    }}>
                        <Sparkles size={20} color="white" />
                    </div>
                    <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.03em' }}>
                        Gestion<span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>Forma</span>
                    </span>
                </Link>
            </div>

            <div className="navbar-links">
                <Link to="/home" className={`nav-item ${isActive('/home') ? 'active' : ''}`}>Accueil</Link>
                <Link to="/trainings" className={`nav-item ${isActive('/trainings') ? 'active' : ''}`}>Formations</Link>
                {!user && (
                    <Link to="/become-trainer" className={`nav-item ${isActive('/become-trainer') ? 'active' : ''}`}>
                        Devenir Formateur
                    </Link>
                )}
            </div>

            <div className="navbar-auth">
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {(user.role === 'Admin' || user.role === 'Assistant') && (
                            <Link to="/dashboard" className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', padding: '0.6rem 1.2rem' }}>
                                <LayoutDashboard size={18} /> Dashboard
                            </Link>
                        )}
                        <div className="user-menu">
                            <span className="user-role">{user.role}</span>
                            <button onClick={handleLogout} className="btn-logout" title="Déconnexion">
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link to="/login" className="btn-login">
                            Se connecter
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
