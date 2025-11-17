import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  updatePassword as firebaseUpdatePassword
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../utils/firebase';
import { toast } from 'react-hot-toast';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [escola, setEscola] = useState(null);

  // Buscar dados adicionais do usuário no Firestore
  const fetchUserData = async (uid) => {
    try {
      const userDoc = await getDoc(doc(db, 'usuarios', uid));
      if (userDoc.exists()) {
        const data = { id: userDoc.id, ...userDoc.data() };
        setUserData(data);
        
        // Buscar dados da escola
        if (data.escolaId) {
          const escolaDoc = await getDoc(doc(db, 'escolas', data.escolaId));
          if (escolaDoc.exists()) {
            setEscola({ id: escolaDoc.id, ...escolaDoc.data() });
          }
        }
        
        return data;
      }
      return null;
    } catch (error) {
      console.error('Erro ao buscar dados do usuário:', error);
      return null;
    }
  };

  // Listener de mudanças de autenticação
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        await fetchUserData(firebaseUser.uid);
      } else {
        setUser(null);
        setUserData(null);
        setEscola(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Login
  const signIn = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userData = await fetchUserData(userCredential.user.uid);
      
      if (!userData) {
        throw new Error('Dados do usuário não encontrados');
      }

      if (!userData.ativo) {
        await firebaseSignOut(auth);
        throw new Error('Usuário inativo. Entre em contato com o administrador.');
      }

      toast.success('Login realizado com sucesso!');
      return { user: userCredential.user, userData };
    } catch (error) {
      console.error('Erro no login:', error);
      
      const errorMessages = {
        'auth/invalid-credential': 'Email ou senha inválidos',
        'auth/user-not-found': 'Usuário não encontrado',
        'auth/wrong-password': 'Senha incorreta',
        'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
        'auth/user-disabled': 'Usuário desativado',
        'auth/invalid-email': 'Email inválido'
      };

      const message = errorMessages[error.code] || error.message;
      toast.error(message);
      throw error;
    }
  };

  // Registro
  const signUp = async (email, password, dadosUsuario) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // Atualizar perfil do Firebase Auth
      await updateProfile(userCredential.user, {
        displayName: dadosUsuario.nome,
        photoURL: dadosUsuario.foto || null
      });

      // Criar documento no Firestore
      await setDoc(doc(db, 'usuarios', uid), {
        email,
        nome: dadosUsuario.nome,
        tipo: dadosUsuario.tipo || 'aluno',
        escolaId: dadosUsuario.escolaId,
        foto: dadosUsuario.foto || null,
        ativo: true,
        criadoEm: new Date()
      });

      await fetchUserData(uid);
      toast.success('Cadastro realizado com sucesso!');
      return userCredential.user;
    } catch (error) {
      console.error('Erro no cadastro:', error);
      
      const errorMessages = {
        'auth/email-already-in-use': 'Este email já está em uso',
        'auth/invalid-email': 'Email inválido',
        'auth/operation-not-allowed': 'Operação não permitida',
        'auth/weak-password': 'Senha muito fraca. Use pelo menos 6 caracteres.'
      };

      const message = errorMessages[error.code] || error.message;
      toast.error(message);
      throw error;
    }
  };

  // Logout
  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserData(null);
      setEscola(null);
      toast.success('Logout realizado com sucesso!');
    } catch (error) {
      console.error('Erro no logout:', error);
      toast.error('Erro ao fazer logout');
      throw error;
    }
  };

  // Resetar senha
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Email de recuperação enviado!');
    } catch (error) {
      console.error('Erro ao resetar senha:', error);
      
      const errorMessages = {
        'auth/user-not-found': 'Usuário não encontrado',
        'auth/invalid-email': 'Email inválido'
      };

      const message = errorMessages[error.code] || 'Erro ao enviar email de recuperação';
      toast.error(message);
      throw error;
    }
  };

  // Atualizar senha
  const updatePassword = async (newPassword) => {
    try {
      if (!user) throw new Error('Usuário não autenticado');
      await firebaseUpdatePassword(user, newPassword);
      toast.success('Senha atualizada com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar senha:', error);
      toast.error('Erro ao atualizar senha');
      throw error;
    }
  };

  // Atualizar perfil
  const updateUserProfile = async (updates) => {
    try {
      if (!user) throw new Error('Usuário não autenticado');

      // Atualizar no Firebase Auth se necessário
      if (updates.nome || updates.foto) {
        await updateProfile(user, {
          displayName: updates.nome || user.displayName,
          photoURL: updates.foto || user.photoURL
        });
      }

      // Atualizar no Firestore
      await setDoc(doc(db, 'usuarios', user.uid), updates, { merge: true });
      
      // Atualizar estado local
      await fetchUserData(user.uid);
      
      toast.success('Perfil atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      toast.error('Erro ao atualizar perfil');
      throw error;
    }
  };

  // Verificar permissões
  const hasPermission = (requiredRole) => {
    if (!userData) return false;

    const roleHierarchy = {
      'admin_master': 4,
      'admin_escola': 3,
      'instrutor': 2,
      'aluno': 1
    };

    const userLevel = roleHierarchy[userData.tipo] || 0;
    const requiredLevel = roleHierarchy[requiredRole] || 0;

    return userLevel >= requiredLevel;
  };

  // Verificar se é da mesma escola
  const isSameSchool = (escolaId) => {
    return userData?.escolaId === escolaId;
  };

  const value = {
    user,
    userData,
    escola,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updatePassword,
    updateUserProfile,
    fetchUserData,
    hasPermission,
    isSameSchool,
    // Helper booleans
    isAuthenticated: !!user,
    isAdmin: userData?.tipo === 'admin_escola' || userData?.tipo === 'admin_master',
    isInstrutor: userData?.tipo === 'instrutor',
    isAluno: userData?.tipo === 'aluno',
    isMaster: userData?.tipo === 'admin_master'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
