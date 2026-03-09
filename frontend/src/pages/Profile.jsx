import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Package, Heart, User as UserIcon } from 'lucide-react';

function Profile() {
    const { user, authTokens, logoutUser } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [activeTab, setActiveTab] = useState('orders');

    useEffect(() => {
        if (user) {
            fetchOrders();
            fetchWishlist();
        }
    }, [user, authTokens]);

    const fetchOrders = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${authTokens.access}` } };
            const { data } = await axios.get('http://127.0.0.1:8000/api/orders/myorders/', config);
            setOrders(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchWishlist = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${authTokens.access}` } };
            const { data } = await axios.get('http://127.0.0.1:8000/api/users/wishlist/', config);
            setWishlist(data);
        } catch (err) {
            console.error(err);
        }
    };

    const removeFromWishlist = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${authTokens.access}` } };
            await axios.post(`http://127.0.0.1:8000/api/users/wishlist/toggle/${id}/`, {}, config);
            fetchWishlist(); // refresh
        } catch (err) {
            console.error(err);
        }
    };

    if (!user) return <div style={{ textAlign: 'center', padding: '5rem 0' }}>Please login to view profile.</div>;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem', minHeight: '80vh', display: 'flex', gap: '2rem' }}>
            {/* Sidebar menu */}
            <div className="glass-panel" style={{ width: '280px', flexShrink: 0, padding: '1rem', alignSelf: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--accent-gold)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000' }}>
                        <UserIcon size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hello,</div>
                        <div style={{ fontWeight: 'bold' }}>{user.email}</div>
                    </div>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    <li style={{ marginBottom: '0.5rem' }}>
                        <button
                            onClick={() => setActiveTab('orders')}
                            style={{ width: '100%', textAlign: 'left', padding: '1rem', background: activeTab === 'orders' ? 'rgba(255, 255, 255, 0.05)' : 'transparent', border: 'none', color: activeTab === 'orders' ? 'var(--accent-gold)' : 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', transition: 'var(--transition)', borderRadius: '4px' }}
                        >
                            <Package size={18} /> My Orders
                        </button>
                    </li>
                    <li style={{ marginBottom: '0.5rem' }}>
                        <button
                            onClick={() => setActiveTab('wishlist')}
                            style={{ width: '100%', textAlign: 'left', padding: '1rem', background: activeTab === 'wishlist' ? 'rgba(255, 255, 255, 0.05)' : 'transparent', border: 'none', color: activeTab === 'wishlist' ? 'var(--accent-gold)' : 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', transition: 'var(--transition)', borderRadius: '4px' }}
                        >
                            <Heart size={18} /> My Wishlist
                        </button>
                    </li>
                    <li style={{ marginTop: '2rem' }}>
                        <button
                            onClick={logoutUser}
                            style={{ width: '100%', textAlign: 'left', padding: '1rem', background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem' }}
                        >
                            Logout
                        </button>
                    </li>
                </ul>
            </div>

            {/* Content Area */}
            <div style={{ flexGrow: 1 }}>

                {activeTab === 'orders' && (
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>My Orders</h2>
                        {orders.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>You have no placed orders yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {orders.map(order => (
                                    <div key={order.id} style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            <span>Order #{order.id}</span>
                                            <span>{new Date(order.created_at).toLocaleDateString()}</span>
                                        </div>
                                        {order.orderItems.map(item => (
                                            <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                                <div style={{ width: '60px', height: '60px', background: 'var(--bg-darker)', borderRadius: '4px', overflow: 'hidden' }}>
                                                    <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                                </div>
                                                <div style={{ flexGrow: 1 }}>
                                                    <div><Link to={`/product/${item.product}`} style={{ color: '#fff', textDecoration: 'none' }}>{item.name}</Link></div>
                                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Qty: {item.qty}</div>
                                                </div>
                                                <div style={{ fontWeight: 'bold' }}>${item.price}</div>
                                            </div>
                                        ))}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '1rem' }}>
                                            <span>Status: {order.is_delivered ? <span style={{ color: 'green' }}>Delivered</span> : 'Processing'}</span>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Total: ${order.total_price}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'wishlist' && (
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>My Wishlist</h2>
                        {wishlist.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>Your wishlist is empty.</p>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                {wishlist.map(item => (
                                    <div key={item.id} style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '1rem', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                                        <button onClick={() => removeFromWishlist(item.product.id)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer' }}>✖</button>
                                        <Link to={`/product/${item.product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <div style={{ height: '150px', background: 'var(--bg-darker)', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <img src={item.product.image_url} alt={item.product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                                            </div>
                                            <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.product.name}</div>
                                            <div style={{ fontWeight: 'bold' }}>${item.product.price}</div>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
}

export default Profile;
