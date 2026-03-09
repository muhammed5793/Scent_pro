import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

function Navbar() {
    const { user } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?keyword=${searchQuery}`);
        }
    };

    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            background: 'rgba(10, 10, 10, 0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            padding: '1rem 2rem'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                {/* Logo & Links */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                        <ShoppingBag color="var(--accent-gold)" size={24} />
                        <span className="title-gold" style={{ fontSize: '1.5rem', letterSpacing: '2px' }}>Aura</span>
                    </Link>

                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <Link to="/" className="nav-link">HOME</Link>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '5px' }} className="nav-link group">
                            SHOP <Menu size={14} />
                            {/* Mega Menu Dropdown */}
                            <div className="mega-menu" style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                background: 'var(--bg-card)',
                                padding: '1.5rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'none',
                                minWidth: '200px',
                                zIndex: 10,
                                flexDirection: 'column',
                                gap: '1rem'
                            }}>
                                <Link to="/shop?category=edp" style={{ color: '#fff', textDecoration: 'none' }}>Eau de Parfum</Link>
                                <Link to="/shop?category=edt" style={{ color: '#fff', textDecoration: 'none' }}>Eau de Toilette</Link>
                                <Link to="/shop?category=attar" style={{ color: '#fff', textDecoration: 'none' }}>Attars & Oils</Link>
                                <Link to="/shop?category=gift-sets" style={{ color: '#fff', textDecoration: 'none' }}>Gift Sets</Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleSearch} style={{ flexGrow: 1, maxWidth: '500px', margin: '0 2rem' }}>
                    <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(255,255,255,0.05)' }}>
                        <Search size={18} color="var(--text-muted)" style={{ marginRight: '0.5rem' }} />
                        <input
                            type="text"
                            placeholder="Search fragrances, brands..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--text-main)',
                                outline: 'none',
                                width: '100%'
                            }}
                        />
                    </div>
                </form>

                {/* Icons */}
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>

                    {user ? (
                        <Link to="/profile" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <User size={20} /> <span style={{ fontSize: '0.9rem' }}>Hi, {user.username || user.first_name}</span>
                        </Link>
                    ) : (
                        <Link to="/login" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <User size={20} /> <span style={{ fontSize: '0.9rem' }}>Login</span>
                        </Link>
                    )}

                    <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }}></div>

                    <Link to="/cart" className="nav-link" style={{ position: 'relative' }}>
                        <ShoppingBag size={20} />
                        {cartItems.length > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--accent-gold)',
                                color: '#000',
                                fontSize: '0.7rem',
                                fontWeight: 'bold',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}>
                                {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                            </span>
                        )}
                    </Link>
                </div>

            </div>

            {/* Inject a tiny bit of inline CSS for the mega menu hover effect */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .group:hover .mega-menu { display: flex !important; }
            `}} />
        </nav>
    );
}

export default Navbar;
