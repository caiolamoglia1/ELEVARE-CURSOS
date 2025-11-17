import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getCursosByEscola,
  getCursoById,
  getEtapasByCurso,
  createCurso,
  updateCurso,
  deleteCurso,
  createEtapa,
  updateEtapa
} from '../utils/firestore';
import { toast } from 'react-hot-toast';

export const useCursos = (filters = {}) => {
  const { userData } = useAuth();
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userData?.escolaId) {
      setLoading(false);
      return;
    }

    const fetchCursos = async () => {
      try {
        setLoading(true);
        const data = await getCursosByEscola(userData.escolaId, filters);
        setCursos(data);
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar cursos:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCursos();
  }, [userData?.escolaId, JSON.stringify(filters)]);

  const refetch = async () => {
    if (!userData?.escolaId) return;
    
    try {
      setLoading(true);
      const data = await getCursosByEscola(userData.escolaId, filters);
      setCursos(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { cursos, loading, error, refetch };
};

export const useCurso = (cursoId) => {
  const [curso, setCurso] = useState(null);
  const [etapas, setEtapas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!cursoId) {
      setLoading(false);
      return;
    }

    const fetchCurso = async () => {
      try {
        setLoading(true);
        const [cursoData, etapasData] = await Promise.all([
          getCursoById(cursoId),
          getEtapasByCurso(cursoId)
        ]);
        
        setCurso(cursoData);
        setEtapas(etapasData);
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar curso:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCurso();
  }, [cursoId]);

  const refetch = async () => {
    if (!cursoId) return;
    
    try {
      setLoading(true);
      const [cursoData, etapasData] = await Promise.all([
        getCursoById(cursoId),
        getEtapasByCurso(cursoId)
      ]);
      
      setCurso(cursoData);
      setEtapas(etapasData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { curso, etapas, loading, error, refetch };
};

export const useCursoActions = () => {
  const { userData } = useAuth();
  const [loading, setLoading] = useState(false);

  const criarCurso = async (dadosCurso) => {
    if (!userData?.escolaId) {
      toast.error('Erro: Escola não identificada');
      return null;
    }

    try {
      setLoading(true);
      const cursoId = await createCurso({
        ...dadosCurso,
        escolaId: userData.escolaId
      });
      toast.success('Curso criado com sucesso!');
      return cursoId;
    } catch (error) {
      console.error('Erro ao criar curso:', error);
      toast.error('Erro ao criar curso');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const editarCurso = async (cursoId, updates) => {
    try {
      setLoading(true);
      await updateCurso(cursoId, updates);
      toast.success('Curso atualizado com sucesso!');
      return true;
    } catch (error) {
      console.error('Erro ao atualizar curso:', error);
      toast.error('Erro ao atualizar curso');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const excluirCurso = async (cursoId) => {
    try {
      setLoading(true);
      await deleteCurso(cursoId);
      toast.success('Curso excluído com sucesso!');
      return true;
    } catch (error) {
      console.error('Erro ao excluir curso:', error);
      toast.error('Erro ao excluir curso');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const adicionarEtapa = async (cursoId, dadosEtapa) => {
    try {
      setLoading(true);
      const etapaId = await createEtapa(cursoId, dadosEtapa);
      toast.success('Aula adicionada com sucesso!');
      return etapaId;
    } catch (error) {
      console.error('Erro ao adicionar aula:', error);
      toast.error('Erro ao adicionar aula');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const editarEtapa = async (cursoId, etapaId, updates) => {
    try {
      setLoading(true);
      await updateEtapa(cursoId, etapaId, updates);
      toast.success('Aula atualizada com sucesso!');
      return true;
    } catch (error) {
      console.error('Erro ao atualizar aula:', error);
      toast.error('Erro ao atualizar aula');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    criarCurso,
    editarCurso,
    excluirCurso,
    adicionarEtapa,
    editarEtapa,
    loading
  };
};
