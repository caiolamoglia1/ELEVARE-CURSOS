import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';

// ========== ESCOLAS ==========
export const createEscola = async (escolaData) => {
  try {
    const escolaRef = await addDoc(collection(db, 'escolas'), {
      ...escolaData,
      ativa: true,
      criadoEm: serverTimestamp()
    });
    return escolaRef.id;
  } catch (error) {
    console.error('Erro ao criar escola:', error);
    throw error;
  }
};

export const getEscolaById = async (escolaId) => {
  try {
    const escolaDoc = await getDoc(doc(db, 'escolas', escolaId));
    if (escolaDoc.exists()) {
      return { id: escolaDoc.id, ...escolaDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar escola:', error);
    throw error;
  }
};

// ========== USUÁRIOS ==========
export const createUsuario = async (uid, userData) => {
  try {
    await updateDoc(doc(db, 'usuarios', uid), {
      ...userData,
      criadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    throw error;
  }
};

export const getUsuarioById = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'usuarios', uid));
    if (userDoc.exists()) {
      return { id: userDoc.id, ...userDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    throw error;
  }
};

export const updateUsuario = async (uid, updates) => {
  try {
    await updateDoc(doc(db, 'usuarios', uid), {
      ...updates,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    throw error;
  }
};

// ========== CURSOS ==========
export const createCurso = async (cursoData) => {
  try {
    const cursoRef = await addDoc(collection(db, 'cursos'), {
      ...cursoData,
      ativo: true,
      matriculados: 0,
      avaliacao: 0,
      totalAvaliacoes: 0,
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp()
    });
    return cursoRef.id;
  } catch (error) {
    console.error('Erro ao criar curso:', error);
    throw error;
  }
};

export const getCursoById = async (cursoId) => {
  try {
    const cursoDoc = await getDoc(doc(db, 'cursos', cursoId));
    if (cursoDoc.exists()) {
      return { id: cursoDoc.id, ...cursoDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar curso:', error);
    throw error;
  }
};

export const getCursosByEscola = async (escolaId, filters = {}) => {
  try {
    let q = query(
      collection(db, 'cursos'),
      where('escolaId', '==', escolaId),
      where('ativo', '==', true)
    );

    if (filters.categoria) {
      q = query(q, where('categoria', '==', filters.categoria));
    }

    if (filters.instrutorId) {
      q = query(q, where('instrutor.id', '==', filters.instrutorId));
    }

    if (filters.gratis !== undefined) {
      q = query(q, where('gratis', '==', filters.gratis));
    }

    q = query(q, orderBy('criadoEm', 'desc'));

    if (filters.limit) {
      q = query(q, limit(filters.limit));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar cursos:', error);
    throw error;
  }
};

export const updateCurso = async (cursoId, updates) => {
  try {
    await updateDoc(doc(db, 'cursos', cursoId), {
      ...updates,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error('Erro ao atualizar curso:', error);
    throw error;
  }
};

export const deleteCurso = async (cursoId) => {
  try {
    await updateDoc(doc(db, 'cursos', cursoId), {
      ativo: false,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error('Erro ao deletar curso:', error);
    throw error;
  }
};

// ========== ETAPAS ==========
export const createEtapa = async (cursoId, etapaData) => {
  try {
    const etapaRef = await addDoc(
      collection(db, 'cursos', cursoId, 'etapas'),
      etapaData
    );
    return etapaRef.id;
  } catch (error) {
    console.error('Erro ao criar etapa:', error);
    throw error;
  }
};

export const getEtapasByCurso = async (cursoId) => {
  try {
    const q = query(
      collection(db, 'cursos', cursoId, 'etapas'),
      orderBy('ordem', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar etapas:', error);
    throw error;
  }
};

export const updateEtapa = async (cursoId, etapaId, updates) => {
  try {
    await updateDoc(
      doc(db, 'cursos', cursoId, 'etapas', etapaId),
      updates
    );
  } catch (error) {
    console.error('Erro ao atualizar etapa:', error);
    throw error;
  }
};

// ========== MATRÍCULAS ==========
export const createMatricula = async (matriculaData) => {
  try {
    const matriculaRef = await addDoc(collection(db, 'matriculas'), {
      ...matriculaData,
      status: 'ativo',
      percentualCompleto: 0,
      etapasCompletas: [],
      etapaAtual: 1,
      dataMatricula: serverTimestamp(),
      dataConclusao: null,
      certificadoId: null
    });
    return matriculaRef.id;
  } catch (error) {
    console.error('Erro ao criar matrícula:', error);
    throw error;
  }
};

export const getMatriculasByAluno = async (alunoId) => {
  try {
    const q = query(
      collection(db, 'matriculas'),
      where('alunoId', '==', alunoId),
      orderBy('dataMatricula', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar matrículas:', error);
    throw error;
  }
};

export const getMatriculaByCursoAluno = async (cursoId, alunoId) => {
  try {
    const q = query(
      collection(db, 'matriculas'),
      where('cursoId', '==', cursoId),
      where('alunoId', '==', alunoId),
      limit(1)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() };
  } catch (error) {
    console.error('Erro ao buscar matrícula:', error);
    throw error;
  }
};

export const updateMatricula = async (matriculaId, updates) => {
  try {
    await updateDoc(doc(db, 'matriculas', matriculaId), updates);
  } catch (error) {
    console.error('Erro ao atualizar matrícula:', error);
    throw error;
  }
};

// ========== PROGRESSO ==========
export const updateProgresso = async (matriculaId, etapaId, progressoData) => {
  try {
    const progressoRef = doc(db, 'progresso_aulas', `${matriculaId}_${etapaId}`);
    await updateDoc(progressoRef, {
      ...progressoData,
      ultimoAcesso: serverTimestamp()
    });
  } catch (error) {
    // Se não existe, cria novo
    await addDoc(collection(db, 'progresso_aulas'), {
      matriculaId,
      etapaId,
      ...progressoData,
      dataInicio: serverTimestamp(),
      ultimoAcesso: serverTimestamp()
    });
  }
};

// ========== CERTIFICADOS ==========
export const createCertificado = async (certificadoData) => {
  try {
    const certRef = await addDoc(collection(db, 'certificados'), {
      ...certificadoData,
      dataEmissao: serverTimestamp(),
      validado: true
    });
    return certRef.id;
  } catch (error) {
    console.error('Erro ao criar certificado:', error);
    throw error;
  }
};

export const getCertificadoById = async (certId) => {
  try {
    const certDoc = await getDoc(doc(db, 'certificados', certId));
    if (certDoc.exists()) {
      return { id: certDoc.id, ...certDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar certificado:', error);
    throw error;
  }
};

export const getCertificadosByAluno = async (alunoId) => {
  try {
    const q = query(
      collection(db, 'certificados'),
      where('alunoId', '==', alunoId),
      orderBy('dataEmissao', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar certificados:', error);
    throw error;
  }
};

// ========== AVALIAÇÕES ==========
export const createAvaliacao = async (avaliacaoData) => {
  try {
    const avaliacaoRef = await addDoc(collection(db, 'avaliacoes'), {
      ...avaliacaoData,
      data: serverTimestamp()
    });
    return avaliacaoRef.id;
  } catch (error) {
    console.error('Erro ao criar avaliação:', error);
    throw error;
  }
};

export const getAvaliacoesByCurso = async (cursoId) => {
  try {
    const q = query(
      collection(db, 'avaliacoes'),
      where('cursoId', '==', cursoId),
      orderBy('data', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar avaliações:', error);
    throw error;
  }
};

export { Timestamp, serverTimestamp };
