import React from 'react';
import ReactionBox from './ReactionBox';

const PostCard = ({ post }) => {
  const isPhoto = post.type === 'astrophoto';

  return (
    <article className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', transition: 'transform 0.3s', display: 'flex', flexDirection: 'column' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontWeight: 800, color: 'white' }}>{post.title}</h2>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span>By <span style={{ color: 'var(--accent-blue)' }}>{post.author}</span></span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
      </header>

      {isPhoto && post.imageUrl && (
        <div style={{ marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
          <img src={post.imageUrl} alt={post.title} style={{ width: '100%', height: 'auto', display: 'block' }} loading="lazy" />
        </div>
      )}

      <div style={{ color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
        {isPhoto ? (
          <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', borderLeft: '3px solid var(--accent-purple)' }}>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--accent-purple)' }}>Acquisition Details</h4>
            <p style={{ fontSize: '0.95rem' }}>{post.description}</p>
          </div>
        ) : (
          <p>{post.excerpt}</p>
        )}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <ReactionBox post={post} />
      </div>
    </article>
  );
};

export default PostCard;
