import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll
} from 'firebase/storage';
import { storage } from './firebase';

/**
 * Upload de arquivo com progresso
 * @param {File} file - Arquivo a ser enviado
 * @param {string} path - Caminho no Storage (ex: 'cursos/video123.mp4')
 * @param {function} onProgress - Callback de progresso (0-100)
 * @returns {Promise<string>} URL do arquivo
 */
export const uploadFile = (file, path, onProgress = null) => {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) {
          onProgress(Math.round(progress));
        }
      },
      (error) => {
        console.error('Erro no upload:', error);
        reject(error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};

/**
 * Upload simples sem callback de progresso
 */
export const uploadFileSimple = async (file, path) => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error('Erro no upload:', error);
    throw error;
  }
};

/**
 * Deletar arquivo
 */
export const deleteFile = async (path) => {
  try {
    const fileRef = ref(storage, path);
    await deleteObject(fileRef);
    return true;
  } catch (error) {
    console.error('Erro ao deletar arquivo:', error);
    throw error;
  }
};

/**
 * Listar arquivos em um diretório
 */
export const listFiles = async (path) => {
  try {
    const listRef = ref(storage, path);
    const result = await listAll(listRef);
    
    const files = await Promise.all(
      result.items.map(async (itemRef) => {
        const url = await getDownloadURL(itemRef);
        return {
          name: itemRef.name,
          fullPath: itemRef.fullPath,
          url
        };
      })
    );
    
    return files;
  } catch (error) {
    console.error('Erro ao listar arquivos:', error);
    throw error;
  }
};

/**
 * Gerar path único para arquivo
 */
export const generateFilePath = (escolaId, tipo, filename) => {
  const timestamp = Date.now();
  const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
  return `escolas/${escolaId}/${tipo}/${timestamp}_${sanitizedFilename}`;
};

/**
 * Upload de vídeo de curso
 */
export const uploadVideoAula = async (file, escolaId, cursoId, etapaId, onProgress) => {
  const path = generateFilePath(
    escolaId,
    `cursos/${cursoId}/videos`,
    `etapa_${etapaId}_${file.name}`
  );
  return await uploadFile(file, path, onProgress);
};

/**
 * Upload de thumbnail de curso
 */
export const uploadThumbnailCurso = async (file, escolaId, cursoId) => {
  const path = generateFilePath(
    escolaId,
    `cursos/${cursoId}/thumbnails`,
    file.name
  );
  return await uploadFileSimple(file, path);
};

/**
 * Upload de material complementar
 */
export const uploadMaterialComplementar = async (file, escolaId, cursoId, etapaId) => {
  const path = generateFilePath(
    escolaId,
    `cursos/${cursoId}/materiais`,
    `etapa_${etapaId}_${file.name}`
  );
  return await uploadFileSimple(file, path);
};

/**
 * Upload de foto de perfil
 */
export const uploadFotoPerfil = async (file, userId) => {
  const path = `usuarios/${userId}/perfil/${Date.now()}_${file.name}`;
  return await uploadFileSimple(file, path);
};

/**
 * Upload de logo da escola
 */
export const uploadLogoEscola = async (file, escolaId) => {
  const path = `escolas/${escolaId}/logo/${Date.now()}_${file.name}`;
  return await uploadFileSimple(file, path);
};

/**
 * Validar tipo de arquivo
 */
export const validateFileType = (file, allowedTypes) => {
  return allowedTypes.some(type => file.type.includes(type));
};

/**
 * Validar tamanho de arquivo (em MB)
 */
export const validateFileSize = (file, maxSizeMB) => {
  const fileSizeMB = file.size / (1024 * 1024);
  return fileSizeMB <= maxSizeMB;
};

/**
 * Formatar tamanho de arquivo
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
