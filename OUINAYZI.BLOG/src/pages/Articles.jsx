import React from 'react';
import { initialArticles } from '../data/mockData';
import PostCard from '../components/PostCard';
import { BookOpen } from 'lucide-react';

const Articles = () => {
  return (
    <div className="container animate-fade-in">
      <header style={{ padding: '3rem 0 2rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <BookOpen size={40} color="var(--accent-purple)" />
          Astronomy Articles
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px' }}>
          Dive into the mysteries of space with our collection of astronomy articles. From the birth of stars to navigating the night sky, expand your cosmic knowledge.
        </p>
      </header>

      <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        {initialArticles.map(article => (
          <PostCard key={article.id} post={article} />
        ))}
      </div>
    </div>
  );
};

export default Articles;
