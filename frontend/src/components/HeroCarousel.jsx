import React, { useState, useEffect } from 'react';

const banners = [
    { id: 1, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=1920', title: 'The Royal Collection', subtitle: 'Discover the depth of Oud Wood.' },
    { id: 2, img: 'https://images.unsplash.com/photo-1599553641261-ded88a86a67f?auto=format&fit=crop&q=80&w=1920', title: 'Spring Florals', subtitle: 'Refresh your scent wardrobe.' },
    { id: 3, img: 'https://images.unsplash.com/photo-1610996883296-6dbbed29a43a?auto=format&fit=crop&q=80&w=1920', title: 'Heritage Attars', subtitle: 'Pure concentrated oils from the East.' }
];

function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ position: 'relative', width: '100%', height: '400px', overflow: 'hidden', marginBottom: '2rem' }}>
            {banners.map((banner, index) => (
                <div
                    key={banner.id}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: index === current ? 1 : 0,
                        transition: 'opacity 1s ease-in-out',
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${banner.img})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center',
                        padding: '2rem'
                    }}
                >
                    <h2 className="title-gold" style={{ fontSize: '3.5rem', marginBottom: '1rem', transform: index === current ? 'translateY(0)' : 'translateY(20px)', transition: 'transform 1s ease-out', opacity: index === current ? 1 : 0 }}>
                        {banner.title}
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: '#eee', transform: index === current ? 'translateY(0)' : 'translateY(20px)', transition: 'transform 1s ease-out 0.2s', opacity: index === current ? 1 : 0 }}>
                        {banner.subtitle}
                    </p>
                </div>
            ))}

            {/* Indicators */}
            <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px' }}>
                {banners.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            border: 'none',
                            background: current === idx ? 'var(--accent-gold)' : 'rgba(255,255,255,0.5)',
                            cursor: 'pointer',
                            transition: 'background 0.3s'
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export default HeroCarousel;
