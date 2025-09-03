import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.title}>Mini Blog</h1>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Articles</Link>
        <Link to="/create" style={styles.link}>Créer un article</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #e9ecef',
    marginBottom: '2rem',
  },
  title: {
    margin: 0,
    color: '#343a40',
  },
  links: {
    display: 'flex',
    gap: '1rem',
  },
  link: {
    textDecoration: 'none',
    color: '#495057',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
  },
};

export default Navigation;