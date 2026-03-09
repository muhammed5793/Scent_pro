import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

function ProductRow({ title, endpoint, sortStr }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRow = async () => {
            try {
                const { data } = await axios.get(`http://127.0.0.1:8000/api/products/?sort=${sortStr}`);
                setProducts(data.products.slice(0, 5)); // Just get 5 for the row
            } catch (err) {
                console.error("Error fetching row products", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRow();
    }, [sortStr]);

    if (loading) return null;
    if (products.length === 0) return null;

    return (
        <div style={{ background: 'var(--bg-card)', padding: '1.5rem', marginBottom: '2rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)' }}>{title}</h3>
                <Link to={`/shop?sort=${sortStr}`} style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem', background: 'var(--accent-gold)', padding: '0.3rem 1rem', borderRadius: '4px', color: '#000', fontWeight: 'bold' }}>
                    VIEW ALL
                </Link>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                {products.map(product => (
                    <Link to={`/product/${product.slug}`} key={product.id} style={{ minWidth: '220px', maxWidth: '220px', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }} className="glass-panel">
                        <div style={{ height: '220px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-darker)' }}>
                            <img src={product.image_url} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ padding: '1rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{product.brand}</span>
                            <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h4>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '0.5rem' }}>
                                <div style={{ background: 'green', color: 'white', padding: '2px 6px', borderRadius: '3px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                                    {product.rating} <Star size={10} fill="white" />
                                </div>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({product.num_reviews})</span>
                            </div>

                            <div style={{ marginTop: 'auto', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                ${product.price}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default ProductRow;
