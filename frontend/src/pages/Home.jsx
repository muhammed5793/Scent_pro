import React from 'react';
import CategoryBar from '../components/CategoryBar';
import HeroCarousel from '../components/HeroCarousel';
import ProductRow from '../components/ProductRow';

function Home() {
    return (
        <div style={{ background: 'var(--bg-main)', minHeight: '100vh', paddingBottom: '3rem' }}>
            <CategoryBar />

            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem' }}>
                <HeroCarousel />

                <ProductRow title="Top Rated Fragrances" sortStr="top_rated" />
                <ProductRow title="New Arrivals" sortStr="newest" />
                <ProductRow title="Premium Selections" sortStr="price_high" />
            </div>
        </div>
    );
}

export default Home;
