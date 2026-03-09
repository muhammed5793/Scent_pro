import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

function ProductDetail() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qty, setQty] = useState(1);

    // Reviews
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [reviewMessage, setReviewMessage] = useState('');

    // Contexts
    const { addToCart } = useContext(CartContext);
    const { user, authTokens } = useContext(AuthContext);

    useEffect(() => {
        fetchProduct();
    }, [slug]);

    const fetchProduct = async () => {
        try {
            const { data } = await axios.get(`http://127.0.0.1:8000/api/products/${slug}/`);
            setProduct(data);
        } catch (err) {
            setError('Product not found or failed to load.');
        } finally {
            setLoading(false);
        }
    };

    const submitReviewHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-type': 'application/json',
                    Authorization: `Bearer ${authTokens.access}`
                }
            };
            await axios.post(
                `http://127.0.0.1:8000/api/products/${slug}/reviews/`,
                { rating, comment },
                config
            );
            setReviewMessage('Review submitted successfully!');
            setRating(0);
            setComment('');
            fetchProduct(); // Refresh product to get new review
        } catch (err) {
            setReviewMessage(err.response?.data?.detail || 'Error submitting review.');
        }
    };

    const toggleWishlist = async () => {
        if (!user) {
            alert("Please login to add to wishlist");
            return;
        }
        try {
            const config = { headers: { Authorization: `Bearer ${authTokens.access}` } };
            const res = await axios.post(`http://127.0.0.1:8000/api/users/wishlist/toggle/${product.id}/`, {}, config);
            if (res.data.status === 'added') {
                alert('Added to wishlist!');
            } else {
                alert('Removed from wishlist');
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '5rem 0' }}>Loading...</div>;
    if (error) return <div style={{ textAlign: 'center', padding: '5rem 0', color: '#ff4d4d' }}>{error}</div>;
    if (!product) return null;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', minHeight: '80vh' }}>
            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
                <ArrowLeft size={16} /> Back to Collection
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '4rem', marginBottom: '4rem' }}>
                {/* Images */}
                <div style={{ position: 'relative', background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <button
                        onClick={toggleWishlist}
                        style={{ position: 'absolute', top: '20px', right: '20px', background: 'var(--bg-main)', border: 'none', padding: '0.8rem', borderRadius: '50%', cursor: 'pointer', display: 'flex' }}
                    >
                        <Heart size={20} color="var(--accent-gold)" />
                    </button>
                    <img src={product.image_url} alt={product.name} style={{ width: '100%', maxWidth: '400px', objectFit: 'contain' }} />
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{product.brand}</span>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem' }}>
                        <div style={{ background: 'green', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
                            {product.rating} <Star size={14} fill="white" />
                        </div>
                        <span style={{ color: 'var(--text-muted)' }}>{product.num_reviews} Ratings & Reviews</span>
                    </div>

                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                        ${product.price} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>Inclusive of all taxes</span>
                    </div>

                    <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '2rem' }}>{product.description}</p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
                        <div>
                            <span style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Size</span>
                            <div style={{ padding: '0.5rem 1rem', border: '1px solid var(--accent-gold)', borderRadius: '4px', display: 'inline-block', color: 'var(--accent-gold)' }}>
                                {product.size_ml} ml
                            </div>
                        </div>

                        <div>
                            <span style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Quantity</span>
                            <select
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                style={{ background: 'var(--bg-card)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '4px', outline: 'none' }}
                            >
                                {[...Array(Math.min(product.stock, 5)).keys()].map(x => (
                                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                        <button
                            onClick={() => addToCart(product, qty)}
                            disabled={product.stock === 0}
                            className="btn-primary"
                            style={{ flexGrow: 1, padding: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem' }}
                        >
                            <ShoppingBag size={20} /> {product.stock > 0 ? 'ADD TO CART' : 'OUT OF STOCK'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Ratings & Reviews Section */}
            <div style={{ marginTop: '4rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '3rem' }}>
                <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>Ratings & Reviews</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '3rem' }}>
                    {/* Write a Review */}
                    <div className="glass-panel" style={{ padding: '2rem', alignSelf: 'start' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Write a Review</h3>
                        {user ? (
                            <form onSubmit={submitReviewHandler}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Rating</label>
                                    <select
                                        value={rating}
                                        onChange={(e) => setRating(Number(e.target.value))}
                                        style={{ width: '100%', background: 'var(--bg-darker)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '0.8rem', borderRadius: '4px', outline: 'none' }}
                                    >
                                        <option value="">Select...</option>
                                        <option value="1">1 - Poor</option>
                                        <option value="2">2 - Fair</option>
                                        <option value="3">3 - Good</option>
                                        <option value="4">4 - Very Good</option>
                                        <option value="5">5 - Excellent</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Comment</label>
                                    <textarea
                                        rows="4"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        style={{ width: '100%', background: 'var(--bg-darker)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '0.8rem', borderRadius: '4px', outline: 'none', resize: 'vertical' }}
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-primary" style={{ width: '100%' }}>Submit</button>
                                {reviewMessage && <div style={{ marginTop: '1rem', color: reviewMessage.includes('successful') ? 'green' : 'red' }}>{reviewMessage}</div>}
                            </form>
                        ) : (
                            <div style={{ color: 'var(--text-muted)' }}>
                                Please <Link to="/login" style={{ color: 'var(--accent-gold)' }}>login</Link> to write a review.
                            </div>
                        )}
                    </div>

                    {/* Review List */}
                    <div>
                        {product.reviews.length === 0 && <div style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to review!</div>}
                        {product.reviews.map((review) => (
                            <div key={review.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                                    <div style={{ background: 'green', color: 'white', padding: '2px 6px', borderRadius: '3px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                                        {review.rating} <Star size={10} fill="white" />
                                    </div>
                                    <strong style={{ fontSize: '1.1rem' }}>{review.name || 'Anonymous User'}</strong>
                                </div>
                                <p style={{ color: '#ccc', lineHeight: '1.4', marginBottom: '0.5rem' }}>{review.comment}</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(review.created_at).toLocaleDateString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
