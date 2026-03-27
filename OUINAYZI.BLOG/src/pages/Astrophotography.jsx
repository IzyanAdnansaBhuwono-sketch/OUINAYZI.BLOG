import React from 'react';
import { initialAstrophotos } from '../data/mockData';
import PostCard from '../components/PostCard';
import { Camera } from 'lucide-react';

const Astrophotography = () => {
  return (
    <div className="container animate-fade-in">
      <header style={{ padding: '3rem 0 2rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Camera size={40} color="var(--accent-blue)" />
          Astrophotography Gallery
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px' }}>
          A dedicated space for astrophotographers to share their captures of the cosmos. Every image includes details on the equipment used and processing steps taken.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))', gap: '2rem' }}>
        {initialAstrophotos.map(photo => (
          <PostCard key={photo.id} post={photo} />
        ))}
      </div>
    </div>
  );
};

export default Astrophotography;
