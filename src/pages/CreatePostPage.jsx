import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { api } from '../services/api';

const CreatePostPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (postData) => {
    setLoading(true);
    setError(null);
    
    try {
      // JSONPlaceholder ne sauvegarde pas réellement les données
      // mais simule une réponse réussie
      await api.createPost(postData);
      
      // Rediriger vers la liste des articles après création
      navigate('/', { 
        state: { message: 'Article créé avec succès!' } 
      });
    } catch (err) {
      setError('Erreur lors de la création de l\'article');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Créer un nouvel article</h2>
      
      {error && <div style={styles.error}>{error}</div>}
      
      <PostForm onSubmit={handleSubmit} />
      
      {loading && (
        <div style={styles.overlay}>
          <div style={styles.loading}>Publication en cours...</div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 1rem',
    position: 'relative',
  },
  heading: {
    marginBottom: '2rem',
    color: '#343a40',
  },
  error: {
    padding: '1rem',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb',
    borderRadius: '4px',
    marginBottom: '1.5rem',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loading: {
    padding: '2rem',
    backgroundColor: 'white',
    border: '1px solid #ced4da',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
};

export default CreatePostPage;