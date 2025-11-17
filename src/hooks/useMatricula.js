import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  createMatricula,
  getMatriculasByAluno,
  getMatriculaByCursoAluno,
  updateMatricula,
  updateProgresso
} from '../utils/firestore';
import { toast } from 'react-hot-toast';

export const useMatriculas = () => {
  const { userData } = useAuth();
  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userData?.id) {
      setLoading(false);
      return;
    }

    const fetchMatriculas = async () => {
      try {
        setLoading(true);
        const data = await getMatriculasByAluno(userData.id);
        setMatriculas(data);
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar matrículas:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMatriculas();
  }, [userData?.id]);

  const refetch = async () => {
    if (!userData?.id) return;
    
    try {
      setLoading(true);
      const data = await getMatriculasByAluno(userData.id);
      setMatriculas(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { matriculas, loading, error, refetch };
};

export const useMatricula = (cursoId) => {
  const { userData } = useAuth();
  const [matricula, setMatricula] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userData?.id || !cursoId) {
      setLoading(false);
      return;
    }

    const fetchMatricula = async () => {
      try {
        setLoading(true);
        const data = await getMatriculaByCursoAluno(cursoId, userData.id);
        setMatricula(data);
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar matrícula:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMatricula();
  }, [userData?.id, cursoId]);

  const refetch = async () => {
    if (!userData?.id || !cursoId) return;
    
    try {
      setLoading(true);
      const data = await getMatriculaByCursoAluno(cursoId, userData.id);
      setMatricula(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { matricula, loading, error, refetch };
};

export const useMatriculaActions = () => {
  const { userData } = useAuth();
  const [loading, setLoading] = useState(false);

  const matricular = async (cursoId) => {
    if (!userData?.id || !userData?.escolaId) {
      toast.error('Erro: Usuário não identificado');
      return null;
    }

    try {
      setLoading(true);
      
      // Verificar se já está matriculado
      const matriculaExistente = await getMatriculaByCursoAluno(cursoId, userData.id);
      if (matriculaExistente) {
        toast.info('Você já está matriculado neste curso');
        return matriculaExistente.id;
      }

      const matriculaId = await createMatricula({
        alunoId: userData.id,
        cursoId,
        escolaId: userData.escolaId
      });
      
      toast.success('Matrícula realizada com sucesso!');
      return matriculaId;
    } catch (error) {
      console.error('Erro ao matricular:', error);
      toast.error('Erro ao realizar matrícula');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const atualizarProgresso = async (matriculaId, etapaId, dados) => {
    try {
      await updateProgresso(matriculaId, etapaId, dados);
      return true;
    } catch (error) {
      console.error('Erro ao atualizar progresso:', error);
      return false;
    }
  };

  const marcarEtapaCompleta = async (matricula, etapaId, totalEtapas) => {
    try {
      const etapasCompletas = [...(matricula.etapasCompletas || [])];
      
      if (!etapasCompletas.includes(etapaId)) {
        etapasCompletas.push(etapaId);
      }

      const percentualCompleto = Math.round((etapasCompletas.length / totalEtapas) * 100);
      const concluido = percentualCompleto === 100;

      await updateMatricula(matricula.id, {
        etapasCompletas,
        percentualCompleto,
        ...(concluido && { dataConclusao: new Date() })
      });

      // Atualizar progresso detalhado da etapa
      await updateProgresso(matricula.id, etapaId, {
        completa: true,
        dataConclusao: new Date()
      });

      if (concluido) {
        toast.success('🎉 Parabéns! Você concluiu o curso!');
      }

      return true;
    } catch (error) {
      console.error('Erro ao marcar etapa completa:', error);
      toast.error('Erro ao atualizar progresso');
      return false;
    }
  };

  const atualizarEtapaAtual = async (matriculaId, etapaAtual) => {
    try {
      await updateMatricula(matriculaId, { etapaAtual });
      return true;
    } catch (error) {
      console.error('Erro ao atualizar etapa atual:', error);
      return false;
    }
  };

  return {
    matricular,
    atualizarProgresso,
    marcarEtapaCompleta,
    atualizarEtapaAtual,
    loading
  };
};
