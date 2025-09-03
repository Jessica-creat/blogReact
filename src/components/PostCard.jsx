import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{post.title}</h3>
      <p style={styles.body}>{post.body.substring(0, 100)}...</p>
      <Link to={`/post/${post.id}`} style={styles.link}>
        Lire la suite →
      </Link>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #e9ecef',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  title: {
    marginTop: 0,
    marginBottom: '0.75rem',
    color: '#343a40',
  },
  body: {
    color: '#495057',
    marginBottom: '1rem',
    lineHeight: '1.5',
  },
  link: {
    color: '#0d6efd',
    textDecoration: 'none',
    fontWeight: '500',
  },
};

export default PostCard;