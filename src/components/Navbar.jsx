import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, LogIn, LogOut, LayoutDashboard, Home, User } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const userJson = localStorage.getItem('user');
  let user = null;
  
  if (userJson) {
    try {
      user = JSON.parse(userJson);
    } catch (e) {
      // Ignore
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <ShoppingBag className="icon-brand" size={28} />
        <span>Maxi Market</span>
      </Link>
      
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
          <Home size={18} />
          <span>Inicio</span>
        </Link>
        
        {user?.isAdmin && (
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Listado (Admin)</span>
          </Link>
        )}
        
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              {user.profileImageUrl ? (
                <img 
                  src={user.profileImageUrl} 
                  alt="Perfil" 
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--primary)' }} 
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              ) : (
                <User size={18} className="text-primary" />
              )}
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user.firstName || user.email}</span>
              {user.isAdmin && <span style={{ fontSize: '0.7rem', background: 'var(--primary)', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: 'bold' }}>Admin</span>}
            </div>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              <LogOut size={16} />
              <span>Salir</span>
            </button>
          </div>
        ) : (
          <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
            <LogIn size={18} />
            <span>Ingresar</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
