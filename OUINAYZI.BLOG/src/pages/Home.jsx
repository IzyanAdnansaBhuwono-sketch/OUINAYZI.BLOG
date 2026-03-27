import React from 'react';
import { initialArticles, initialAstrophotos } from '../data/mockData';
import PostCard from '../components/PostCard';
import { Telescope, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <section style={{ 
        textAlign: 'center', 
        padding: '5rem 0', 
        marginBottom: '3rem',
        borderBottom: '1px solid var(--glass-border)' 
      }}>
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: 800, 
          marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #fff, var(--text-muted))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Explore the Cosmos
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-muted)', 
          maxWidth: '600px', 
          margin: '0 auto 2.5rem',
          lineHeight: '1.6'
        }}>
          Welcome to Ouinayzi.blog. A cosmic corner for astronomy enthusiasts, stargazers, and astrophotographers to share the wonders of the universe.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/articles" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={20} /> Read Articles
          </Link>
          <Link to="/astrophotography" className="btn" style={{ 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)',
            display: 'flex', alignItems: 'center', gap: '0.5rem' 
          }}>
            <Telescope size={20} /> View Astrophotography
          </Link>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass color="var(--accent-purple)" /> Featured Article
          </h3>
          <PostCard post={initialArticles[0]} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Telescope color="var(--accent-blue)" /> Latest Astrophoto
          </h3>
          <PostCard post={initialAstrophotos[0]} />
        </div>
      </div>
    </div>
  );
};

export default Home;
