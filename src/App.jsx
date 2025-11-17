import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Pages
import HomePage from './pages/Home';
import LoginPage from './pages/Login';
import CadastroPage from './pages/Cadastro';

// Placeholder pages (to be implemented)
const CursosPage = () => <div className="container mx-auto px-4 py-8"><h1>Cursos</h1></div>;
const CursoPage = () => <div className="container mx-auto px-4 py-8"><h1>Detalhes do Curso</h1></div>;
const PlayerPage = () => <div className="container mx-auto px-4 py-8"><h1>Player</h1></div>;
const MeusCursosPage = () => <div className="container mx-auto px-4 py-8"><h1>Meus Cursos</h1></div>;
const PerfilPage = () => <div className="container mx-auto px-4 py-8"><h1>Perfil</h1></div>;
const AdminPage = () => <div className="container mx-auto px-4 py-8"><h1>Admin</h1></div>;

// Protected Route Component
const ProtectedRoute = ({ children, requireAuth = true, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Layout with Header and Footer
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

// Auth Layout (without Header/Footer)
const AuthLayout = ({ children }) => {
  return <div className="min-h-screen">{children}</div>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes with Layout */}
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/cursos" element={<Layout><CursosPage /></Layout>} />
      <Route path="/curso/:id" element={<Layout><CursoPage /></Layout>} />

      {/* Auth Routes without Layout */}
      <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
      <Route path="/cadastro" element={<AuthLayout><CadastroPage /></AuthLayout>} />

      {/* Protected Routes with Layout */}
      <Route
        path="/meus-cursos"
        element={
          <ProtectedRoute>
            <Layout><MeusCursosPage /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/player/:cursoId"
        element={
          <ProtectedRoute>
            <PlayerPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <Layout><PerfilPage /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requireAdmin>
            <Layout><AdminPage /></Layout>
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <Layout>
            <div className="container mx-auto px-4 py-16 text-center">
              <h1 className="text-6xl font-black text-secondary mb-4">404</h1>
              <p className="text-2xl text-text-secondary mb-8">Página não encontrada</p>
              <a href="/" className="text-secondary hover:text-accent">Voltar ao início</a>
            </div>
          </Layout>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1A1A1A',
                color: '#FFFFFF',
                border: '1px solid #FFD700'
              },
              success: {
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#FFFFFF'
                }
              },
              error: {
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#FFFFFF'
                }
              }
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
