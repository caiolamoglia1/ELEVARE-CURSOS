import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, Users, Clock, ArrowRight } from 'lucide-react';
import { useCursos } from '../hooks/useCursos';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Input from '../components/common/Input';
import { Select } from '../components/common/Input';
import { SkeletonCard } from '../components/common/Skeleton';
import { formatarMoeda, truncarTexto } from '../utils/helpers';
import { cursosPlaceholder, categorias as categoriasPlaceholder } from '../data/cursosPlaceholder';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const { cursos, loading } = useCursos(filters);

  // Usa cursos do Firebase ou placeholders se não houver cursos
  const cursosParaExibir = cursos.length > 0 ? cursos : cursosPlaceholder;

  const categorias = [
    { value: '', label: 'Todas as Categorias' },
    ...categoriasPlaceholder.map(cat => ({ value: cat, label: cat }))
  ];

  const cursosFiltrados = cursosParaExibir
    .filter(curso => {
      // Filtro de categoria
      if (filters.categoria && curso.categoria !== filters.categoria) {
        return false;
      }
      // Filtro de busca
      if (searchTerm) {
        return (
          curso.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          curso.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      return true;
    });

  const handleCursoClick = (cursoId) => {
    if (!user) {
      // Se não estiver logado, redireciona para cadastro
      navigate('/cadastro', { state: { returnTo: `/curso/${cursoId}` } });
    } else {
      // Se estiver logado, vai para o curso
      navigate(`/curso/${cursoId}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-background via-surface to-background py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="gradient-text">Transforme</span> seu futuro
            <br />
            através da educação
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Acesse cursos de qualidade, aprenda no seu ritmo e conquiste certificados reconhecidos
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <Input
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={<Search size={20} />}
              />
            </div>
            <Select
              options={categorias}
              value={filters.categoria || ''}
              onChange={(e) => setFilters({ ...filters, categoria: e.target.value || undefined })}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
            {[
              { label: 'Cursos', value: '50+' },
              { label: 'Alunos', value: '10k+' },
              { label: 'Instrutores', value: '30+' },
              { label: 'Certificados', value: '5k+' }
            ].map((stat, i) => (
              <div key={i} className="bg-surface rounded-lg p-4">
                <div className="text-3xl font-bold text-secondary">{stat.value}</div>
                <div className="text-text-secondary text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">
            {filters.categoria ? `Cursos de ${filters.categoria}` : 'Todos os Cursos'}
          </h2>
          <Button variant="outline" leftIcon={<Filter size={20} />}>
            Filtros
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cursosFiltrados.map(curso => (
              <Card
                key={curso.id}
                hover
                className="overflow-hidden"
                onClick={() => handleCursoClick(curso.id)}
              >
                {/* Thumbnail */}
                <div className="relative h-48 bg-background overflow-hidden">
                  {curso.thumbnail ? (
                    <img
                      src={curso.thumbnail}
                      alt={curso.titulo}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl">
                      📚
                    </div>
                  )}
                  {curso.gratis && (
                    <Badge variant="success" className="absolute top-3 right-3">
                      Grátis
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="primary" size="sm">{curso.categoria}</Badge>
                    <Badge variant="secondary" size="sm">{curso.nivel}</Badge>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
                    {curso.titulo}
                  </h3>

                  <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {truncarTexto(curso.descricao, 100)}
                  </p>

                  {/* Instrutor (placeholder) */}
                  {curso.instrutor && (
                    <div className="flex items-center gap-2 mb-3">
                      <img 
                        src={curso.instrutor.avatar} 
                        alt={curso.instrutor.nome}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-text-secondary">{curso.instrutor.nome}</span>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-text-secondary border-opacity-20">
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="flex items-center space-x-1">
                        <Star size={16} className="text-secondary fill-secondary" />
                        <span>{curso.avaliacaoMedia?.toFixed(1) || curso.avaliacao?.toFixed(1) || '0.0'}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Users size={16} />
                        <span>{curso.totalAlunos || curso.matriculados || 0}</span>
                      </span>
                    </div>
                    
                    <div className="text-lg font-bold text-secondary">
                      {curso.gratis ? 'Grátis' : formatarMoeda(curso.preco)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!loading && cursosFiltrados.length === 0 && (
          <div className="text-center py-16">
            <p className="text-2xl text-text-secondary mb-4">
              Nenhum curso encontrado
            </p>
            <Button onClick={() => { setFilters({}); setSearchTerm(''); }}>
              Limpar filtros
            </Button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-secondary to-accent py-16 px-4 text-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">
            Pronto para começar?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Cadastre-se agora e tenha acesso a todos os cursos gratuitos
          </p>
          <Button
            variant="secondary"
            size="xl"
            onClick={() => navigate('/cadastro')}
            rightIcon={<ArrowRight />}
          >
            Começar Agora
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
