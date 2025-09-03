import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';

const PostDetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostData = async () => {
      try {
        setLoading(true);
        const [postResponse, commentsResponse] = await Promise.all([
          api.getPost(id),
          api.getComments(id)
        ]);
        
        setPost(postResponse.data);
        setComments(commentsResponse.data);
      } catch (err) {
        setError('Erreur lors du chargement de l\'article');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPostData();
  }, [id]);

  if (loading) return <div style={styles.loading}>Chargement...</div>;
  if (error) return <div style={styles.error}>{error}</div>;
  if (!post) return <div style={styles.error}>Article non trouvé</div>;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Retour aux articles</Link>
      
      <article style={styles.article}>
        <h2 style={styles.title}>{post.title}</h2>
        <p style={styles.body}>{post.body}</p>
      </article>

      <section style={styles.commentsSection}>
        <h3 style={styles.commentsTitle}>Commentaires</h3>
        {comments.length === 0 ? (
          <p style={styles.noComments}>Aucun commentaire pour cet article</p>
        ) : (
          comments.map(comment => (
            <div key={comment.id} style={styles.comment}>
              <h4 style={styles.commentAuthor}>{comment.name} ({comment.email})</h4>
              <p style={styles.commentBody}>{comment.body}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  backLink: {
    display: 'inline-block',
    marginBottom: '2rem',
    color: '#0d6efd',
    textDecoration: 'none',
    fontWeight: '500',
  },
  article: {
    marginBottom: '3rem',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    marginTop: 0,
    color: '#343a40',
    fontSize: '2rem',
  },
  body: {
    color: '#495057',
    lineHeight: '1.6',
    fontSize: '1.1rem',
  },
  commentsSection: {
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  commentsTitle: {
    marginTop: 0,
    color: '#343a40',
  },
  noComments: {
    color: '#6c757d',
    fontStyle: 'italic',
  },
  comment: {
    padding: '1rem',
    borderBottom: '1px solid #e9ecef',
  },
  commentAuthor: {
    margin: '0 0 0.5rem 0',
    fontSize: '1rem',
    color: '#495057',
  },
  commentBody: {
    margin: 0,
    color: '#6c757d',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    fontSize: '1.2rem',
  },
  error: {
    textAlign: 'center',
    padding: '2rem',
    color: '#dc3545',
    fontSize: '1.2rem',
  },
};

export default PostDetailPage;