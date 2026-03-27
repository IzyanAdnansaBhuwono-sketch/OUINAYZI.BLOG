import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send } from 'lucide-react';

const ReactionBox = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
  const [dislikes, setDislikes] = useState(post.dislikes);
  const [userReaction, setUserReaction] = useState(null); // 'like', 'dislike', or null
  const [comments, setComments] = useState(post.comments || []);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => {
    if (userReaction === 'like') {
      setLikes(likes - 1);
      setUserReaction(null);
    } else {
      setLikes(userReaction === 'dislike' ? likes + 1 : likes + 1);
      if (userReaction === 'dislike') setDislikes(dislikes - 1);
      setUserReaction('like');
    }
  };

  const handleDislike = () => {
    if (userReaction === 'dislike') {
      setDislikes(dislikes - 1);
      setUserReaction(null);
    } else {
      setDislikes(userReaction === 'like' ? dislikes + 1 : dislikes + 1);
      if (userReaction === 'like') setLikes(likes - 1);
      setUserReaction('dislike');
    }
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const commentObj = {
      id: Date.now(),
      user: "GuestUser",
      text: newComment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
    
    setComments([...comments, commentObj]);
    setNewComment("");
  };

  return (
    <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={handleLike}
          className="glass-panel"
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', 
            background: userReaction === 'like' ? 'rgba(58, 134, 255, 0.2)' : 'var(--glass-bg)',
            color: userReaction === 'like' ? 'var(--accent-blue)' : 'var(--text-main)',
            border: 'none', cursor: 'pointer', borderRadius: '8px', transition: 'all 0.2s'
          }}
        >
          <ThumbsUp size={18} /> <span>{likes}</span>
        </button>
        <button 
          onClick={handleDislike}
          className="glass-panel"
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem',
            background: userReaction === 'dislike' ? 'rgba(255, 58, 58, 0.2)' : 'var(--glass-bg)',
            color: userReaction === 'dislike' ? '#ff3a3a' : 'var(--text-main)',
            border: 'none', cursor: 'pointer', borderRadius: '8px', transition: 'all 0.2s'
          }}
        >
          <ThumbsDown size={18} /> <span>{dislikes}</span>
        </button>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Comments ({comments.length})</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {comments.map((c) => (
            <div key={c.id} className="glass-panel" style={{ padding: '1rem', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--accent-purple)' }}>{c.user}</span>
                <span style={{ color: 'var(--text-muted)' }}>{c.date}</span>
              </div>
              <p style={{ lineHeight: '1.5', fontSize: '0.95rem' }}>{c.text}</p>
            </div>
          ))}
          {comments.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No comments yet. Be the first to share your thoughts!</p>}
        </div>
      </div>

      <form onSubmit={handleSubmitComment} style={{ display: 'flex', gap: '1rem' }}>
        <input 
          type="text" 
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          style={{ 
            flex: 1, padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)',
            background: 'rgba(0,0,0,0.3)', color: 'white', fontFamily: 'inherit', outline: 'none'
          }}
        />
        <button type="submit" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Send size={18} /> Post
        </button>
      </form>
    </div>
  );
};

export default ReactionBox;
