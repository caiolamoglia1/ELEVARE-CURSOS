import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * Formatar data para exibição
 */
export const formatarData = (data, formato = 'dd/MM/yyyy') => {
  if (!data) return '';
  
  try {
    let date;
    
    if (data?.toDate) {
      // Timestamp do Firebase
      date = data.toDate();
    } else if (typeof data === 'string') {
      date = parseISO(data);
    } else {
      date = new Date(data);
    }
    
    if (!isValid(date)) return '';
    
    return format(date, formato, { locale: ptBR });
  } catch (error) {
    console.error('Erro ao formatar data:', error);
    return '';
  }
};

/**
 * Formatar data relativa (ex: "há 2 horas")
 */
export const formatarDataRelativa = (data) => {
  if (!data) return '';
  
  try {
    let date;
    
    if (data?.toDate) {
      date = data.toDate();
    } else if (typeof data === 'string') {
      date = parseISO(data);
    } else {
      date = new Date(data);
    }
    
    if (!isValid(date)) return '';
    
    return formatDistanceToNow(date, { locale: ptBR, addSuffix: true });
  } catch (error) {
    console.error('Erro ao formatar data relativa:', error);
    return '';
  }
};

/**
 * Formatar duração em segundos para string legível
 */
export const formatarDuracao = (segundos) => {
  if (!segundos || segundos < 0) return '0s';
  
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segs = Math.floor(segundos % 60);
  
  const partes = [];
  if (horas > 0) partes.push(`${horas}h`);
  if (minutos > 0) partes.push(`${minutos}min`);
  if (segs > 0 || partes.length === 0) partes.push(`${segs}s`);
  
  return partes.join(' ');
};

/**
 * Formatar duração em minutos para string legível
 */
export const formatarDuracaoMinutos = (minutos) => {
  if (!minutos || minutos < 0) return '0min';
  
  const horas = Math.floor(minutos / 60);
  const mins = Math.floor(minutos % 60);
  
  if (horas > 0) {
    return mins > 0 ? `${horas}h ${mins}min` : `${horas}h`;
  }
  
  return `${mins}min`;
};

/**
 * Calcular percentual de progresso
 */
export const calcularPercentual = (completas, total) => {
  if (!total || total === 0) return 0;
  return Math.round((completas / total) * 100);
};

/**
 * Truncar texto com reticências
 */
export const truncarTexto = (texto, maxLength = 100) => {
  if (!texto) return '';
  if (texto.length <= maxLength) return texto;
  return texto.substring(0, maxLength) + '...';
};

/**
 * Formatar moeda (BRL)
 */
export const formatarMoeda = (valor) => {
  if (valor === 0) return 'Grátis';
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
};

/**
 * Formatar número (com separador de milhares)
 */
export const formatarNumero = (numero) => {
  if (!numero && numero !== 0) return '0';
  
  return new Intl.NumberFormat('pt-BR').format(numero);
};

/**
 * Gerar slug a partir de string
 */
export const gerarSlug = (texto) => {
  if (!texto) return '';
  
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
    .trim()
    .replace(/\s+/g, '-') // Substitui espaços por hífens
    .replace(/-+/g, '-'); // Remove hífens duplicados
};

/**
 * Validar email
 */
export const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validar URL
 */
export const validarURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Copiar texto para clipboard
 */
export const copiarParaClipboard = async (texto) => {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch (error) {
    console.error('Erro ao copiar:', error);
    return false;
  }
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Classificar array por propriedade
 */
export const ordenarPor = (array, propriedade, ordem = 'asc') => {
  return [...array].sort((a, b) => {
    const valorA = a[propriedade];
    const valorB = b[propriedade];
    
    if (ordem === 'asc') {
      return valorA > valorB ? 1 : valorA < valorB ? -1 : 0;
    } else {
      return valorA < valorB ? 1 : valorA > valorB ? -1 : 0;
    }
  });
};

/**
 * Agrupar array por propriedade
 */
export const agruparPor = (array, propriedade) => {
  return array.reduce((grupos, item) => {
    const chave = item[propriedade];
    if (!grupos[chave]) {
      grupos[chave] = [];
    }
    grupos[chave].push(item);
    return grupos;
  }, {});
};

/**
 * Remover duplicatas de array
 */
export const removerDuplicatas = (array, propriedade = null) => {
  if (!propriedade) {
    return [...new Set(array)];
  }
  
  return array.filter((item, index, self) =>
    index === self.findIndex((t) => t[propriedade] === item[propriedade])
  );
};

/**
 * Gerar cor aleatória para avatar
 */
export const gerarCorAvatar = (nome) => {
  const cores = [
    '#EF4444', '#F59E0B', '#10B981', '#3B82F6', 
    '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'
  ];
  
  if (!nome) return cores[0];
  
  const index = nome.charCodeAt(0) % cores.length;
  return cores[index];
};

/**
 * Obter iniciais do nome
 */
export const obterIniciais = (nome) => {
  if (!nome) return '?';
  
  const partes = nome.trim().split(' ');
  if (partes.length === 1) {
    return partes[0].charAt(0).toUpperCase();
  }
  
  return (partes[0].charAt(0) + partes[partes.length - 1].charAt(0)).toUpperCase();
};

/**
 * Verificar se está em modo mobile
 */
export const isMobile = () => {
  return window.innerWidth < 768;
};

/**
 * Scroll suave para elemento
 */
export const scrollParaElemento = (elementId, offset = 0) => {
  const elemento = document.getElementById(elementId);
  if (elemento) {
    const posicao = elemento.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: posicao, behavior: 'smooth' });
  }
};

/**
 * Detectar se usuário está no bottom da página
 */
export const isBottomOfPage = (offset = 100) => {
  return window.innerHeight + window.scrollY >= document.body.offsetHeight - offset;
};
