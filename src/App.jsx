import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import PostsPage from './pages/PostPage.jsx'; // Ajout de l'extension .jsx
import PostDetailPage from './pages/PostDetailPage.jsx'; // Ajout de l'extension .jsx
import CreatePostPage from './pages/CreatePostPage.jsx'; // Ajout de l'extension .jsx
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<PostsPage />} />
            <Route path="/post/:id" element={<PostDetailPage />} />
            <Route path="/create" element={<CreatePostPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;