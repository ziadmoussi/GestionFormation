import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, Building2, LogOut, User as UserIcon, Bell, Search } from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: 'var(--bg-page)' }}>
            {/* Sidebar */}
            <aside className="sidebar" style={{ width: '280px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '3rem', paddingLeft: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '8px' }}></div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            EduTrack
                        </h2>
                    </div>
                </div>

                <nav style={{ flex: 1 }}>
                    <NavLink to="/dashboard" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        <span>Vue d'ensemble</span>
                    </NavLink>
                    <NavLink to="/dashboard/trainings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <BookOpen size={20} />
                        <span>Formations</span>
                    </NavLink>
                    <NavLink to="/dashboard/trainers" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <Users size={20} />
                        <span>Formateurs</span>
                    </NavLink>
                    <NavLink to="/dashboard/companies" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        <Building2 size={20} />
                        <span>Entreprises</span>
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <button onClick={handleLogout} className="btn-premium btn-premium-danger" style={{ width: '100%' }}>
                        <LogOut size={18} />
                        Déconnexion
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Modern Header */}
                <header style={{
                    height: '80px',
                    padding: '0 3rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--border)',
                    backgroundColor: 'rgba(15, 17, 26, 0.5)',
                    backdropFilter: 'blur(10px)',
                    zIndex: 10
                }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            placeholder="Rechercher..."
                            className="premium-input"
                            style={{ paddingLeft: '40px', height: '42px', fontSize: '0.9rem' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ position: 'relative', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                            <Bell size={22} />
                            <div style={{ position: 'absolute', top: '2px', right: '2px', width: '8px', height: '8px', backgroundColor: 'var(--secondary)', borderRadius: '50%', border: '2px solid var(--bg-main)' }}></div>
                        </div>

                        <div style={{ height: '32px', width: '1px', backgroundColor: 'var(--border)' }}></div>

                        {user && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ margin: 0, fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>{user.email.split('@')[0]}</p>
                                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>{user.role}</p>
                                </div>
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '12px',
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(99, 102, 241, 0.1))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    border: '1px solid var(--primary-glow)', color: 'var(--primary)'
                                }}>
                                    <UserIcon size={24} />
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                <main style={{ flex: 1, padding: '2.5rem 3.5rem', overflowY: 'auto' }}>
                    <div className="page-container">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
