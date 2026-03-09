import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Search, ShoppingBag, Filter, Star } from 'lucide-react';
import CartContext from '../context/CartContext';

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(1);

    // Filters & Sorting state
    const query = useQuery();
    const navigate = useNavigate();

    const [keyword, setKeyword] = useState(query.get('keyword') || '');
    const [category, setCategory] = useState(query.get('category') || '');
    const [brand, setBrand] = useState(query.get('brand') || '');
    const [rating, setRating] = useState(query.get('rating') || '');
    const [minPrice, setMinPrice] = useState(query.get('min_price') || '');
    const [maxPrice, setMaxPrice] = useState(query.get('max_price') || '');
    const [sort, setSort] = useState(query.get('sort') || 'newest');
    const [page, setPage] = useState(Number(query.get('page')) || 1);

    const { addToCart } = useContext(CartContext);

    // Available Brands (Derived from Seed Data)
    const availableBrands = ['Tom Ford', 'Maison Francis Kurkdjian', 'Le Labo', 'Creed', 'Christian Dior', 'Chanel', 'Giorgio Armani', 'Dolce & Gabbana', 'Hermes', 'Amouage', 'Abdul Samad Al Qurashi', 'Arabian Oud', 'Maison Margiela', "Penhaligon's", 'Jo Malone'];


    // Categories list for sidebar
    const [categoriesList, setCategoriesList] = useState([]);

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        axios.get(`${apiUrl}/api/products/categories/`)
            .then(res => setCategoriesList(res.data))
            .catch(err => console.log(err));
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            let url = `${apiUrl}/api/products/?page=${page}`;
            if (keyword) url += `&keyword=${keyword}`;
            if (category) url += `&category=${category}`;
            if (brand) url += `&brand=${brand}`;
            if (rating) url += `&rating=${rating}`;
            if (minPrice) url += `&min_price=${minPrice}`;
            if (maxPrice) url += `&max_price=${maxPrice}`;
            if (sort) url += `&sort=${sort}`;

            const { data } = await axios.get(url);
            setProducts(data.products);
            setTotalPages(data.pages);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Update URL
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (category) params.append('category', category);
        if (brand) params.append('brand', brand);
        if (rating) params.append('rating', rating);
        if (minPrice) params.append('min_price', minPrice);
        if (maxPrice) params.append('max_price', maxPrice);
        if (sort) params.append('sort', sort);
        params.append('page', page);
        navigate({ search: params.toString() }, { replace: true });

        fetchProducts();
    }, [keyword, category, brand, rating, minPrice, maxPrice, sort, page]);

    // Also listen to URL changes to update state (e.g., when searching from Navbar)
    useEffect(() => {
        const urlKeyword = query.get('keyword');
        if (urlKeyword !== null && urlKeyword !== keyword) {
            setKeyword(urlKeyword);
            setPage(1);
        }
    }, [query.get('keyword')]);

    const handleFilterReset = () => {
        setKeyword(''); setCategory(''); setBrand(''); setRating(''); setMinPrice(''); setMaxPrice(''); setSort('newest'); setPage(1);
    };

    return (
        <div style={{ display: 'flex', maxWidth: '1400px', margin: '0 auto', padding: '2rem 1rem', minHeight: '80vh', gap: '2rem' }}>

            {/* Sidebar Filters */}
            <div className="glass-panel" style={{ width: '280px', flexShrink: 0, padding: '1.5rem', alignSelf: 'flex-start', position: 'sticky', top: '90px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}><Filter size={18} /> Filters</h2>
                    <button onClick={handleFilterReset} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', cursor: 'pointer', fontSize: '0.85rem' }}>CLEAR ALL</button>
                </div>

                {/* Categories */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-muted)' }}>CATEGORIES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {categoriesList.map(c => (
                            <label key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <input type="radio" name="category" checked={category === c.slug} onChange={() => { setCategory(c.slug); setPage(1); }} />
                                {c.name}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Brands */}
                <div style={{ marginBottom: '1.5rem', maxHeight: '200px', overflowY: 'auto' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-muted)' }}>BRANDS</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {availableBrands.map(b => (
                            <label key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <input type="radio" name="brand" checked={brand === b} onChange={() => { setBrand(b); setPage(1); }} />
                                {b}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Price */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-muted)' }}>PRICE</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input type="number" placeholder="Min" value={minPrice} onChange={e => { setMinPrice(e.target.value); setPage(1); }} className="glass-panel" style={{ width: '100%', padding: '0.5rem', border: 'none', color: '#fff', fontSize: '0.9rem' }} />
                        <span>to</span>
                        <input type="number" placeholder="Max" value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1); }} className="glass-panel" style={{ width: '100%', padding: '0.5rem', border: 'none', color: '#fff', fontSize: '0.9rem' }} />
                    </div>
                </div>

                {/* Rating */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-muted)' }}>CUSTOMER RATINGS</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {[4, 3, 2, 1].map(r => (
                            <label key={r} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                                <input type="radio" name="rating" checked={rating === String(r)} onChange={() => { setRating(String(r)); setPage(1); }} />
                                {r} <Star size={14} fill={r > 0 ? "var(--accent-gold)" : "none"} color="var(--accent-gold)" /> & above
                            </label>
                        ))}
                    </div>
                </div>

            </div>

            {/* Main Content */}
            <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', padding: '1rem', background: 'var(--bg-card)', borderRadius: '8px' }}>
                    <h1 style={{ fontSize: '1.5rem' }}>
                        Fragrances
                        {keyword && <span style={{ color: 'var(--accent-gold)' }}> / Search: "{keyword}"</span>}
                        {category && !keyword && <span style={{ color: 'var(--accent-gold)' }}> / {category}</span>}
                        {brand && <span style={{ color: 'var(--accent-gold)' }}> / {brand}</span>}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sort By:</span>
                        <select
                            value={sort}
                            onChange={(e) => { setSort(e.target.value); setPage(1); }}
                            style={{ background: 'var(--bg-darker)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '0.5rem', borderRadius: '4px', outline: 'none' }}
                        >
                            <option value="newest">Newest First</option>
                            <option value="top_rated">Top Rated</option>
                            <option value="price_low">Price -- Low to High</option>
                            <option value="price_high">Price -- High to Low</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>Loading collection...</div>
                ) : error ? (
                    <div style={{ textAlign: 'center', padding: '5rem 0', color: '#ff4d4d' }}>Error: {error}</div>
                ) : (
                    <>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                            gap: '1.5rem'
                        }}>
                            {products.map(product => (
                                <Link to={`/product/${product.slug}`} key={product.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', cursor: 'pointer', transition: 'var(--transition)', textDecoration: 'none', color: 'inherit' }}>
                                    <div style={{ height: '240px', background: 'var(--bg-darker)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                                        <img src={product.image_url} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                    </div>
                                    <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{product.brand}</span>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', flexGrow: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h3>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '0.5rem' }}>
                                            <div style={{ background: 'green', color: 'white', padding: '2px 6px', borderRadius: '3px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                                                {product.rating} <Star size={10} fill="white" />
                                            </div>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({product.num_reviews})</span>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', marginBottom: '1rem' }}>
                                            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>${product.price}</span>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{product.size_ml}ml</span>
                                        </div>

                                        <button
                                            onClick={(e) => {
                                                e.preventDefault(); // Stop link navigation
                                                e.stopPropagation();
                                                addToCart(product, 1);
                                            }}
                                            className="btn-primary"
                                            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', padding: '0.6rem' }}
                                        >
                                            <ShoppingBag size={16} /> Add to Cart
                                        </button>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem', gap: '0.5rem' }}>
                                {[...Array(totalPages).keys()].map(x => (
                                    <button
                                        key={x + 1}
                                        onClick={() => setPage(x + 1)}
                                        style={{
                                            padding: '0.5rem 1rem',
                                            background: page === x + 1 ? 'var(--accent-gold)' : 'var(--bg-card)',
                                            color: page === x + 1 ? '#000' : '#fff',
                                            border: '1px solid rgba(255,255,255,0.2)',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {x + 1}
                                    </button>
                                ))}
                            </div>
                        )}

                        {products.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                                Oops! No fragrances found matching your filters.
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Shop;
