import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';

const CATEGORIES = ['all', 'conversion', 'bodywork', 'painting', 'interior', 'upgrade'];

const PLACEHOLDER_ITEMS = [
  { id: 1, title: 'G63 AMG — Front Fascia', category: 'conversion', image_url: '/images/gallery/g63-front.jpg', thumb: '/images/gallery/thumbs/g63-front.jpg', car_brand: 'Mercedes-Benz', description: 'Black vertical-slat grille, LED headlights and a clean grey finish.', focus: 'center 40%' },
  { id: 2, title: 'G63 AMG — Side Profile & Wheels', category: 'upgrade', image_url: '/images/gallery/g63-side.jpg', thumb: '/images/gallery/thumbs/g63-side.jpg', car_brand: 'Mercedes-Benz', description: 'Gloss black multi-spoke wheels, side steps and a flawless grey finish.', focus: 'center' },
  { id: 3, title: 'G63 AMG — Rear View', category: 'painting', image_url: '/images/gallery/g63-rear.jpg', thumb: '/images/gallery/thumbs/g63-rear.jpg', car_brand: 'Mercedes-Benz', description: 'Smooth, even paintwork with the spare-wheel cover and G63 AMG badging.', focus: 'center 35%' },
  { id: 4, title: 'G63 AMG — Red Leather Cockpit', category: 'interior', image_url: '/images/gallery/g63-red-cockpit.jpg', thumb: '/images/gallery/thumbs/g63-red-cockpit.jpg', car_brand: 'Mercedes-Benz', description: 'Red diamond-stitched seats, carbon-fibre AMG steering wheel and widescreen digital cockpit.', focus: 'center 45%' },
  { id: 5, title: 'G63 AMG — Red & Black Dashboard', category: 'interior', image_url: '/images/gallery/g63-red-dash.jpg', thumb: '/images/gallery/thumbs/g63-red-dash.jpg', car_brand: 'Mercedes-Benz', description: 'Full red leather dash and centre console with turbine-style vents and a large infotainment screen.', focus: 'center 40%' },
  { id: 6, title: 'G63 AMG — Red Leather Passenger Side', category: 'interior', image_url: '/images/gallery/g63-red-passenger.jpg', thumb: '/images/gallery/thumbs/g63-red-passenger.jpg', car_brand: 'Mercedes-Benz', description: 'Red leather door cards, console and dash panels finished with diamond stitching.', focus: 'center 55%' },
  { id: 7, title: 'G63 AMG — Burgundy Quilted Front Seats', category: 'interior', image_url: '/images/gallery/g63-burgundy-seats.jpg', thumb: '/images/gallery/thumbs/g63-burgundy-seats.jpg', car_brand: 'Mercedes-Benz', description: 'Custom burgundy leather with quilted inserts and red ambient lighting throughout the cabin.', focus: 'center 30%' },
  { id: 8, title: 'G63 AMG — Rear Cabin & Starlight Roof', category: 'interior', image_url: '/images/gallery/g63-rear-cabin.jpg', thumb: '/images/gallery/thumbs/g63-rear-cabin.jpg', car_brand: 'Mercedes-Benz', description: 'Burgundy diamond-quilted rear seats, rear armrest tablet and fibre-optic starlight headliner.', focus: 'center 35%' },
];

export default function Gallery() {
  const [items, setItems] = useState(PLACEHOLDER_ITEMS);
  const [filter, setFilter] = useState('all');
  const loading = false;
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => { fetchGallery(); }, []);

  const fetchGallery = async () => {
    try {
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000));
      const { data, error } = await Promise.race([
        supabase.from('gallery').select('*').order('display_order', { ascending: true }),
        timeout,
      ]);
      if (error) throw error;
      if (data && data.length > 0) setItems(data);
    } catch { /* keep built-in photos */ }
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      else if (e.key === 'ArrowLeft') setLightbox(l => (l - 1 + filtered.length) % filtered.length);
      else if (e.key === 'ArrowRight') setLightbox(l => (l + 1) % filtered.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, filter, items]);

  const visibleCategories = CATEGORIES.filter(c => c === 'all' || items.some(i => i.category === c));
  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

  return (
    <main style={{ paddingTop: 0 }}>
      {/* HEADER WITH FULL-WIDTH VIDEO BACKGROUND */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #0d1a26 0%, var(--bg-primary) 100%)',
          padding: 'clamp(7rem, 16vw, 10rem) 0 clamp(3rem, 8vw, 4rem)',
          minHeight: 'clamp(340px, 60vh, 560px)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/gallery-hero-poster.jpg"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 0,
          }}
        >
          <source src="/images/gallery-hero.mp4" type="video/mp4" />
        </video>

        {/* Dark blue overlay so the text stays readable */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: 'linear-gradient(135deg, rgba(13,26,38,0.85) 0%, rgba(20,20,20,0.55) 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <span className="section-label">Our Work</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>Gallery</h1>
          <p className="section-subtitle" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>Real transformations. Every photo tells a story of what NEOS can do for your Mercedes-Benz.</p>
        </div>
      </section>

      <section style={{ background: 'var(--bg-secondary)', padding: '1.5rem 0', position: 'sticky', top: '70px', zIndex: 100, borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {visibleCategories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{ background: filter === cat ? 'var(--accent-blue)' : 'transparent', color: filter === cat ? '#fff' : 'var(--text-secondary)', border: `1px solid ${filter === cat ? 'var(--accent-blue)' : 'var(--border)'}`, padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.25s ease' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '4rem 0' }}>Loading gallery...</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '4rem 0' }}>No items in this category yet. Check back soon.</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {filtered.map((item, i) => <GalleryCard key={item.id} item={item} eager={i < 6} onClick={() => setLightbox(i)} />)}
            </div>
          )}
        </div>
      </section>

      {lightbox !== null && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', animation: 'fadeIn 0.2s ease' }}>
          <button style={{ position: 'absolute', left: '1rem', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={e => { e.stopPropagation(); setLightbox(l => (l - 1 + filtered.length) % filtered.length); }}><ChevronLeft size={26} /></button>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '900px', width: '100%' }}>
            <img src={filtered[lightbox]?.image_url} alt={filtered[lightbox]?.title} style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: '12px' }} />
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <h3 style={{ color: '#fff', fontWeight: 700 }}>{filtered[lightbox]?.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.4rem' }}>{filtered[lightbox]?.description}</p>
            </div>
          </div>
          <button style={{ position: 'absolute', right: '1rem', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={e => { e.stopPropagation(); setLightbox(l => (l + 1) % filtered.length); }}><ChevronRight size={26} /></button>
          <button style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setLightbox(null)}><X size={20} /></button>
        </div>
      )}
    </main>
  );
}

function GalleryCard({ item, onClick, eager }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', position: 'relative', background: 'var(--bg-card)', border: '1px solid var(--border)', transition: 'all 0.3s ease', transform: hovered ? 'translateY(-4px)' : 'translateY(0)', boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.4)' : 'none' }}>
      <div style={{ position: 'relative', overflow: 'hidden', height: '300px' }}>
        <img src={item.thumb || item.image_url} alt={item.title} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.focus || 'center', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        <div style={{ position: 'absolute', inset: 0, background: hovered ? 'rgba(0,0,0,0.35)' : 'transparent', transition: 'background 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {hovered && <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600, animation: 'fadeIn 0.2s ease', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Expand size={16} /> View</div>}
        </div>
        <span style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'rgba(20,20,20,0.82)', backdropFilter: 'blur(8px)', color: 'var(--accent-blue)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'capitalize', padding: '0.25rem 0.65rem', borderRadius: '50px', border: '1px solid var(--border)' }}>{item.category}</span>
      </div>
      <div style={{ padding: '1.1rem 1.25rem' }}>
        <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>{item.title}</h3>
        {item.car_brand && <p style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>{item.car_brand}</p>}
        {item.description && <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{item.description}</p>}
      </div>
    </div>
  );
}
