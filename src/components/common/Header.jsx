import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Bell, User, LogOut, Settings, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from './Avatar';
import Button from './Button';

const Header = () => {
  const { userData, escola, signOut, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-text-secondary border-opacity-20 backdrop-blur-sm">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            {escola?.logo ? (
              <img src={escola.logo} alt={escola.nome} className="h-10" />
            ) : (
              <>
                <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <BookOpen className="text-primary" size={24} />
                </div>
                <span className="text-xl font-bold gradient-text">
                  {escola?.nome || 'Elevare'}
                </span>
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/cursos"
              className="text-text-primary hover:text-secondary transition-colors font-medium"
            >
              Cursos
            </Link>
            
            {isAuthenticated && (
              <>
                <Link
                  to="/meus-cursos"
                  className="text-text-primary hover:text-secondary transition-colors font-medium"
                >
                  Meus Cursos
                </Link>
                
                {userData?.tipo === 'admin_escola' && (
                  <Link
                    to="/admin"
                    className="text-text-primary hover:text-secondary transition-colors font-medium"
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface rounded-lg transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
                </button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-2 hover:bg-surface p-2 rounded-lg transition-colors"
                  >
                    <Avatar
                      src={userData.foto}
                      nome={userData.nome}
                      size="sm"
                    />
                    <span className="text-text-primary font-medium">
                      {userData.nome?.split(' ')[0]}
                    </span>
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-surface rounded-lg shadow-2xl border border-text-secondary border-opacity-20 py-2 animate-fade-in">
                      <div className="px-4 py-3 border-b border-text-secondary border-opacity-20">
                        <p className="text-sm text-text-primary font-medium">
                          {userData.nome}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {userData.email}
                        </p>
                      </div>

                      <Link
                        to="/perfil"
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-background transition-colors text-text-primary"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User size={16} />
                        <span>Meu Perfil</span>
                      </Link>

                      <Link
                        to="/meus-cursos"
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-background transition-colors text-text-primary"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <BookOpen size={16} />
                        <span>Meus Cursos</span>
                      </Link>

                      <Link
                        to="/configuracoes"
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-background transition-colors text-text-primary"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings size={16} />
                        <span>Configurações</span>
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-background transition-colors text-error border-t border-text-secondary border-opacity-20 mt-2"
                      >
                        <LogOut size={16} />
                        <span>Sair</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate('/login')}
                >
                  Entrar
                </Button>
                <Button
                  variant="primary"
                  onClick={() => navigate('/cadastro')}
                >
                  Cadastrar
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-text-primary hover:bg-surface rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-text-secondary border-opacity-20 animate-slide-in">
            <div className="flex flex-col space-y-3">
              <Link
                to="/cursos"
                className="px-4 py-2 text-text-primary hover:bg-surface rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cursos
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/meus-cursos"
                    className="px-4 py-2 text-text-primary hover:bg-surface rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Meus Cursos
                  </Link>
                  
                  <Link
                    to="/perfil"
                    className="px-4 py-2 text-text-primary hover:bg-surface rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Meu Perfil
                  </Link>

                  {userData?.tipo === 'admin_escola' && (
                    <Link
                      to="/admin"
                      className="px-4 py-2 text-text-primary hover:bg-surface rounded-lg transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="text-left px-4 py-2 text-error hover:bg-surface rounded-lg transition-colors"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={() => {
                      navigate('/login');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Entrar
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      navigate('/cadastro');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Cadastrar
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
