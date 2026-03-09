import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function CategoryBar() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        // Fetch categories dynamically
        axios.get('http://127.0.0.1:8000/api/products/categories/')
            .then(res => {
                // Optionally append hardcoded functional links like "Offers" if they don't exist in DB
                const dbCats = res.data;
                setCategories([
                    { name: 'Offers', slug: '?sort=price_low', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80', isLink: true },
                    ...dbCats,
                    { name: 'Best Sellers', slug: '?sort=top_rated', img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&q=80', isLink: true }
                ]);
            })
            .catch(err => console.log(err));
    }, []);

    return (
        <div style={{
            background: 'var(--bg-card)',
            padding: '1rem',
            marginBottom: '1rem',
            display: 'flex',
            justifyContent: 'auto',
            gap: '1.5rem',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            overflowX: 'auto',
            whiteSpace: 'nowrap'
        }}>
            {categories.map((c, i) => (
                <Link
                    to={c.isLink ? `/shop${c.slug}` : `/shop?category=${c.slug}`}
                    key={i}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textDecoration: 'none',
                        color: 'var(--text-main)',
                        margin: '0 0.5rem',
                        transition: 'var(--transition)'
                    }}
                    className="category-circle-link"
                >
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        marginBottom: '0.5rem',
                        border: '2px solid transparent',
                        transition: 'border-color 0.3s ease',
                        background: 'var(--bg-darker)'
                    }}>
                        {c.image_url || c.img ? (
                            <img src={c.image_url || c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : null}
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{c.name}</span>
                </Link>
            ))}
        </div>
    );
}

export default CategoryBar;
