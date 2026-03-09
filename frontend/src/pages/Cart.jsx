import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, Bookmark } from 'lucide-react';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

function Cart() {
    const { cartItems, savedForLater, removeFromCart, addToCart, saveForLater, moveToCart, removeSaved, cartTotal } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const checkoutHandler = () => {
        if (!user) {
            navigate('/login?redirect=cart');
        } else {
            alert('Checkout flow not implemented in this demo.');
        }
    };

    const tax = (Number(cartTotal) * 0.08).toFixed(2);
    const shipping = cartItems.length > 0 ? (Number(cartTotal) > 150 ? 0 : 15.00) : 0;
    const finalTotal = (Number(cartTotal) + Number(tax) + Number(shipping)).toFixed(2);
    const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 1rem', minHeight: '80vh', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>

            {/* Left Column: Cart & Saved Items */}
            <div style={{ flexGrow: 1, minWidth: '60%' }}>
                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                        Shopping Cart ({totalItems} Items)
                    </h1>

                    {cartItems.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                            <ShoppingBag size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Your cart is empty.</p>
                            <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Continue Shopping</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {cartItems.map(item => (
                                <div key={item.product} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>

                                    <Link to={`/product/${item.product}`}>
                                        <div style={{ width: '100px', height: '100px', background: 'var(--bg-darker)', borderRadius: '8px', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                            <img src={item.image_url} alt={item.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                                        </div>
                                    </Link>

                                    <div style={{ flexGrow: 1 }}>
                                        <Link to={`/product/${item.product}`} style={{ textDecoration: 'none', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>{item.name}</Link>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '1rem' }}>{item.size_ml}ml</span>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,255,255,0.2)', padding: '0.2rem', borderRadius: '4px' }}>
                                                <button onClick={() => addToCart(item, item.qty - 1)} disabled={item.qty <= 1} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '0.2rem' }}><Minus size={14} /></button>
                                                <span style={{ width: '20px', textAlign: 'center' }}>{item.qty}</span>
                                                <button onClick={() => addToCart(item, item.qty + 1)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '0.2rem' }}><Plus size={14} /></button>
                                            </div>

                                            <button onClick={() => saveForLater(item.product)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}>
                                                <Bookmark size={14} /> Save for later
                                            </button>

                                            <button onClick={() => removeFromCart(item.product)} style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}>
                                                <Trash2 size={14} /> Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
                                        ${(item.price * item.qty).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Saved For Later Section */}
                {savedForLater.length > 0 && (
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                            Saved for Later ({savedForLater.length} Items)
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                            {savedForLater.map(item => (
                                <div key={item.product} style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
                                    <Link to={`/product/${item.product}`}>
                                        <div style={{ height: '140px', background: 'var(--bg-darker)', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                            <img src={item.image_url} alt={item.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                                        </div>
                                    </Link>
                                    <div style={{ fontSize: '0.9rem', marginBottom: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                                    <div style={{ fontWeight: 'bold', marginBottom: '1rem' }}>${item.price}</div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                                        <button onClick={() => moveToCart(item.product)} className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.85rem' }}>Move to Cart</button>
                                        <button onClick={() => removeSaved(item.product)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}>Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Right Column: Price Details */}
            {cartItems.length > 0 && (
                <div style={{ width: '350px', flexShrink: 0 }}>
                    <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '90px' }}>
                        <h2 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            Price Details
                        </h2>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem' }}>
                            <span>Price ({totalItems} items)</span>
                            <span>${cartTotal}</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem' }}>
                            <span>Discount</span>
                            <span style={{ color: '#4caf50' }}>-$0.00</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem' }}>
                            <span>Taxes</span>
                            <span>${tax}</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                            <span>Delivery Charges</span>
                            <span style={{ color: shipping === 0 ? '#4caf50' : '#fff' }}>
                                {shipping === 0 ? 'Free' : `$${shipping}`}
                            </span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed rgba(255,255,255,0.2)', borderBottom: '1px dashed rgba(255,255,255,0.2)', padding: '1.5rem 0', marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: 'bold' }}>
                            <span>Total Amount</span>
                            <span>${finalTotal}</span>
                        </div>

                        {shipping === 0 && (
                            <div style={{ color: '#4caf50', fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                                You are saving on shipping charges with this order!
                            </div>
                        )}

                        <button
                            className="btn-primary"
                            style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}
                            onClick={checkoutHandler}
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Cart;
